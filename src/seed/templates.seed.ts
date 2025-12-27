import { PrismaClient } from '@prisma/client';

// Initialize Prisma Client
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding resume templates...');

  // Insert multiple resume templates at once
  await prisma.template.createMany({
    data: [
      {
        // Template name
        name: 'Basic',

        // HTML structure with placeholders
        html: `
        <html>
          <head>
            <style>
              body { font-family: Arial; padding: 40px; }
              h1 { margin-bottom: 0; }
              ul { padding-left: 20px; }
            </style>
          </head>
          <body>
            <h1>{{name}}</h1>
            <p>{{summary}}</p>

            <h3>Skills</h3>
            <ul>{{skills}}</ul>
          </body>
        </html>
        `,
      },
      {
        // Another template with modern styling
        name: 'Modern',

        html: `
        <html>
          <head>
            <style>
              body { font-family: 'Segoe UI'; padding: 40px; }
              h1 { color: #2c3e50; }
              h3 { color: #2980b9; }
            </style>
          </head>
          <body>
            <h1>{{name}}</h1>
            <p><em>{{summary}}</em></p>

            <h3>Skills</h3>
            <ul>{{skills}}</ul>
          </body>
        </html>
        `,
      },
    ],
  });

  console.log('✅ Templates seeded successfully');
}

// Run the seed function
main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    // Close Prisma connection
    await prisma.$disconnect();
  });
