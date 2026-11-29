import Link from "next/link";
import { Plus } from "lucide-react";
import { BooksCatalog } from "@/components/books/books-catalog";

export default function BooksPage() {
  return (
    <main id="content" className="stack">
      <div className="page-heading">
        <div>
          <h1>Book catalog</h1>
        </div>
        <Link className="button" href="/books/new">
          <Plus size={17} aria-hidden="true" /> Add a title
        </Link>
      </div>
      <BooksCatalog />
    </main>
  );
}
