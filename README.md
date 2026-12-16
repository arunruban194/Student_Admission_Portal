# Student Admission Portal

A college/training project (2022). Admins manage institutes and courses; students sign up and enrol.

- `springapp/` – Spring Boot 2.6 API (JWT login, JPA, MySQL), port 8080
- `reactapp/` – React 17 app, port 3000

## What you need

- Java 8 or newer (checked with 8 and 21)
- Node 14 or newer (checked with 24)
- MySQL 8

## Run it

**1. Database login.** The app uses MySQL on `localhost:3306` with user `root` and password `root`. If yours is
different, change the first two settings in `springapp/src/main/resources/application.properties`, or set the
environment variables `DB_USERNAME` and `DB_PASSWORD`. The `student_portal` database and its tables are created on the
first start.

**2. Backend**

```bash
cd springapp
./mvnw spring-boot:run
```

On Windows use `mvnw.cmd spring-boot:run`.

**3. Frontend**, in a second terminal

```bash
cd reactapp
npm install
npm start
```

Open http://localhost:3000.

## Log in

- **Admin:** http://localhost:3000/admin/login with `admin@portal.com` / `admin123` (a demo account, created on the first start)
- **Student:** use Sign-up on the home page, then log in

Start as the admin: add an institute, then add a course using that institute's id. Students can then enrol.

## Tests

`./mvnw test` in `springapp` (uses an in-memory database, no MySQL needed) and `npm test` in `reactapp`.
