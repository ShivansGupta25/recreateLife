import assert from "node:assert/strict";
import { test } from "node:test";
import bcrypt from "bcrypt";
import express from "express";
import { createAuthRouter } from "./auth.js";

function postRegistration(url, body) {
  return fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function withRegistrationEndpoint(prisma, run) {
  const app = express();
  app.use(express.json());
  app.use("/api/auth", createAuthRouter(prisma));

  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const address = server.address();
    await run(`http://127.0.0.1:${address.port}/api/auth/register`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("registration rejects missing and invalid fields before database access", async () => {
  let databaseCalled = false;
  const prisma = {
    user: {
      findUnique: async () => {
        databaseCalled = true;
        return null;
      },
    },
  };

  await withRegistrationEndpoint(prisma, async (url) => {
    const response = await postRegistration(url, {
      name: " ",
      email: "not-an-email",
      password: "short",
    });
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.deepEqual(Object.keys(body.errors).sort(), ["email", "name", "password"]);
  });

  assert.equal(databaseCalled, false);
});

test("registration stores a bcrypt hash and returns only public user fields", async () => {
  let createdData;
  const createdAt = new Date().toISOString();
  const prisma = {
    user: {
      findUnique: async () => null,
      create: async ({ data }) => {
        createdData = data;
        return {
          id: 1,
          name: data.name,
          email: data.email,
          createdAt,
        };
      },
    },
  };

  await withRegistrationEndpoint(prisma, async (url) => {
    const response = await postRegistration(url, {
      name: " Ada Lovelace ",
      email: " ADA@Example.com ",
      password: "correct horse battery staple",
    });
    const body = await response.json();

    assert.equal(response.status, 201);
    assert.deepEqual(body.user, {
      id: 1,
      name: "Ada Lovelace",
      email: "ada@example.com",
      createdAt,
    });
    assert.equal("password" in body.user, false);
  });

  assert.notEqual(createdData.password, "correct horse battery staple");
  assert.equal(await bcrypt.compare("correct horse battery staple", createdData.password), true);
});

test("registration returns conflict when the email is already registered", async () => {
  let createCalled = false;
  const prisma = {
    user: {
      findUnique: async () => ({ id: 1 }),
      create: async () => {
        createCalled = true;
        throw new Error("Create must not run for an existing email.");
      },
    },
  };

  await withRegistrationEndpoint(prisma, async (url) => {
    const response = await postRegistration(url, {
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "correct horse battery staple",
    });

    assert.equal(response.status, 409);
  });

  assert.equal(createCalled, false);
});

test("registration handles concurrent duplicate email submissions", async () => {
  const prisma = {
    user: {
      findUnique: async () => null,
      create: async () => {
        const error = new Error("Unique constraint failed.");
        error.code = "P2002";
        throw error;
      },
    },
  };

  await withRegistrationEndpoint(prisma, async (url) => {
    const response = await postRegistration(url, {
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "correct horse battery staple",
    });

    assert.equal(response.status, 409);
  });
});
