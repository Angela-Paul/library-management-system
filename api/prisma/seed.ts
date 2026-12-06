import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
const prisma = new PrismaClient();

async function main() {
  const genres = [
    { name: 'Fiction', slug: 'fiction' },
    { name: 'African Literature', slug: 'african-literature' },
    { name: 'Science & Technology', slug: 'science-technology' },
    { name: 'Biography', slug: 'biography' },
  ];

  for (const g of genres) {
    await prisma.genre.upsert({
      where: { slug: g.slug },
      update: {},
      create: g,
    });
  }

  const genreRows = await prisma.genre.findMany();
  const idOf = (slug: string) => genreRows.find((g) => g.slug === slug)!.id;

  const books = [
    // Fiction
    { title: 'The Kite Runner', author: 'Khaled Hosseini', isbn: '9781594631931', genre: 'fiction' },
    { title: 'Things Fall Apart', author: 'Chinua Achebe', isbn: '9780385474542', genre: 'fiction' },
    { title: 'Animal Farm', author: 'George Orwell', isbn: '9780451526342', genre: 'fiction' },
    { title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780062315007', genre: 'fiction' },
    // African Literature
    { title: 'A Grain of Wheat', author: 'Ngũgĩ wa Thiong’o', isbn: '9780143026358', genre: 'african-literature' },
    { title: 'The River Between', author: 'Ngũgĩ wa Thiong’o', isbn: '9780435905484', genre: 'african-literature' },
    { title: 'Weep Not, Child', author: 'Ngũgĩ wa Thiong’o', isbn: '9780435908249', genre: 'african-literature' },
    { title: 'Kintu', author: 'Jennifer Nansubuga Makumbi', isbn: '9781617754074', genre: 'african-literature' },
    // Science & Technology
    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', genre: 'science-technology' },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '9780135957059', genre: 'science-technology' },
    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', genre: 'science-technology' },
    { title: 'The Innovators', author: 'Walter Isaacson', isbn: '9781476708706', genre: 'science-technology' },
    // Biography
    { title: 'Unbowed', author: 'Wangari Maathai', isbn: '9780307276230', genre: 'biography' },
    { title: 'Long Walk to Freedom', author: 'Nelson Mandela', isbn: '9780316548182', genre: 'biography' },
    { title: 'Dreams from My Father', author: 'Barack Obama', isbn: '9781400082773', genre: 'biography' },
    { title: 'Born a Crime', author: 'Trevor Noah', isbn: '9780399588174', genre: 'biography' },
  ];

  for (const b of books) {
    await prisma.book.upsert({
      where: { isbn: b.isbn },
      update: {},
      create: {
        title: b.title,
        author: b.author,
        isbn: b.isbn,
        totalCopies: 3,
        availableCopies: 3,
        genreId: idOf(b.genre),
      },
    });
  }

  const librarianPassword = await bcrypt.hash('Librarian123!', 10);
  await prisma.user.upsert({
    where: { email: 'librarian@library.com' },
    update: {},
    create: {
      email: 'librarian@library.com',
      name: 'Head Librarian',
      password: librarianPassword,
      role: 'LIBRARIAN',
    },
  });

  const spaces = [
    { name: 'Room A', capacity: 4 },
    { name: 'Room B', capacity: 8 },
    { name: 'Quiet Study Pod', capacity: 1 },
  ];
  for (const s of spaces) {
    await prisma.space.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  console.log('Seeded 4 genres, 16 books, 1 librarian and 3 spaces');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });