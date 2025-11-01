import supertest from "supertest";
import { web } from "../src/application/web";
import { logger } from "../src/application/logging";
import { UserTest } from "./test-utils";
import { response } from "express";

describe("POST /api/users", () => {
  afterEach(async () => {
    await UserTest.delete();
  });

  it("should reject register new user if request is invalid", async () => {
    const response = await supertest(web).post("/api/users").send({
      username: "",
      password: "",
      name: "",
    });
    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("should can create new users", async () => {
    const response = await supertest(web).post("/api/users").send({
      username: "test",
      password: "rahasia",
      name: "MuhhDipzz",
    });
    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.username).toBe("test");
    expect(response.body.data.name).toBe("MuhhDipzz");
  });
});

describe("POST /api/users/login", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await UserTest.delete();
  });

  it("Should be able to login", async () => {
    const response = await supertest(web).post("/api/users/login").send({
      username: "test",
      password: "test",
    });

    logger.info(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.username).toBe("test");
    expect(response.body.data.token).toBeDefined();
  });

  it("Should rejected if password is wrong", async () => {
    const response = await supertest(web).post("/api/users/login").send({
      username: "test",
      password: "123",
    });

    logger.info(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });

  it("Should rejected if username is wrong", async () => {
    const response = await supertest(web).post("/api/users/login").send({
      username: "123",
      password: "test",
    });

    logger.info(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });

  it("Should rejected if login is invalid", async () => {
    const response = await supertest(web).post("/api/users/login").send({
      username: "",
      password: "",
    });

    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });
});

describe("GET /api/users/current", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await UserTest.delete();
  });

  it("should be able to get user", async () => {
    const response = await supertest(web)
      .get("/api/users/current")
      .set("token", "test");

    logger.info(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.username).toBe("test");
    expect(response.body.data.name).toBe("test");
  });

  it("should rejected if token not match", async () => {
    const response = await supertest(web)
      .get("/api/users/current")
      .set("token", "salah");

    logger.info(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });
});

describe("PATCH /api/users/current", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await UserTest.delete();
  });

  it("should can update name", async () => {
    const response = await supertest(web)
      .patch("/api/users/current")
      .set("token", "test")
      .send({
        name: "dipzz",
      });

    logger.info(response.body);

    expect(response.status).toBe(200);
    expect(response.body.data.username).toBe("test");
    expect(response.body.data.name).toBe("dipzz");
  });

  it("should can update password", async () => {
    const response = await supertest(web)
      .patch("/api/users/current")
      .set("token", "test")
      .send({
        password: "tested",
      });

    logger.info(response.body);

    expect(response.status).toBe(200);
    expect(response.body.data.username).toBe("test");
    expect(response.body.data.name).toBe("test");
  });

  it("should rejected if user request is invalid", async () => {
    const response = await supertest(web)
      .patch("/api/users/current")
      .set("token", "test")
      .send({
        name: "",
        password: "",
      });

    logger.info(response.body);

    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("should rejected if token not match", async () => {
    const response = await supertest(web)
      .patch("/api/users/current")
      .set("token", "salah")
      .send({
        name: "dipzz",
        password: "tested",
      });

    logger.info(response.body);

    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });
});

describe("DELETE /api/users/logout", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await UserTest.delete();
  });

  it("should can user logout", async () => {
    const response = await supertest(web)
      .delete("/api/users/logout")
      .set("token", "test");
    expect(response.status).toBe(200);
    expect(response.body.data.message).toBeDefined();

    logger.info(response.body);
    const user = await UserTest.get();
    expect(user.token).toBeNull();
  });

  it("should rejected if token not match", async () => {
    const response = await supertest(web)
      .delete("/api/users/logout")
      .set("token", "salah");
    logger.info(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });
});
