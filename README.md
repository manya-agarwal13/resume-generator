<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>

<p align="center">
  A <b>production-grade Resume Generator Backend</b> built using 
  <a href="http://nodejs.org" target="_blank">Node.js</a> and 
  <a href="https://nestjs.com" target="_blank">NestJS</a>, designed with 
  <b>FAANG-level backend engineering practices</b>.
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@nestjs/core" target="_blank">
  <img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NestJS Version" />
</a>
<a href="https://github.com/your-username/resume-generator/blob/main/LICENSE" target="_blank">
  <img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="License" />
</a>
<a href="#" target="_blank">
  <img src="https://img.shields.io/badge/Prisma-ORM-blueviolet" alt="Prisma" />
</a>
<a href="#" target="_blank">
  <img src="https://img.shields.io/badge/JWT-Authentication-success" alt="JWT" />
</a>
<a href="#" target="_blank">
  <img src="https://img.shields.io/badge/PDF-Puppeteer-orange" alt="PDF" />
</a>
</p>

---

## Description

This project is a **scalable, secure Resume Generator backend** that allows users to:

- Authenticate using JWT
- Create and manage resumes
- Preview resumes using HTML templates
- Export resumes as high-quality PDFs

The system is designed following **clean architecture**, **module-scoped dependency injection**, and **real-world backend patterns** expected in **FAANG-level interviews**.

---

## System Highlights (Why This Project Stands Out)

- **Stateless JWT Authentication** (scalable & cloud-ready)
- **Ownership-based Authorization** (prevents horizontal privilege escalation)
- **Template-driven Resume Rendering** (Handlebars)
- **HTML Preview before PDF generation** (performance-optimized)
- **Strict DTO validation**
- **Fully testable & modular architecture**

---

## Tech Stack

- **Framework:** NestJS (TypeScript)
- **ORM:** Prisma
- **Database:** PostgreSQL / MySQL
- **Auth:** JWT
- **Template Engine:** Handlebars
- **PDF Generation:** Puppeteer
- **Testing:** Jest
- **API Docs:** Swagger

---

## Project Structure


  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
