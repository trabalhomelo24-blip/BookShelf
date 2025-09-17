// src/components/Footer.tsx

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} BookShelf. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Feito com ❤️ para amantes de livros
          </p>
        </div>
      </div>
    </footer>
  );
}<footer className="w-full bg-gray-100 py-4 mt-8">
  <p className="text-center text-sm text-gray-500">
    © 2025 BookShelf. Todos os direitos reservados.
  </p>
</footer>
