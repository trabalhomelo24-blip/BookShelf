// src/components/Header.tsx

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              BookShelf
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link href="/">
              <Button variant="ghost" className="text-foreground hover:bg-accent hover:text-accent-foreground">
                Início
              </Button>
            </Link>
            <Link href="/library">
              <Button variant="ghost" className="text-foreground hover:bg-accent hover:text-accent-foreground">
                Biblioteca
              </Button>
            </Link>
            <Link href="/add">
              <Button variant="ghost" className="text-foreground hover:bg-accent hover:text-accent-foreground">
                Adicionar Livro
              </Button>
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5 text-foreground" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-6">
                <Link href="/">
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground">
                    🏠 Início
                  </Button>
                </Link>
                <Link href="/library">
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground">
                    📚 Biblioteca
                  </Button>
                </Link>
                <Link href="/add">
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground">
                    ➕ Adicionar Livro
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}<header className="w-full bg-white shadow-md">
  <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
    <h1 className="text-2xl font-bold text-indigo-600">BookShelf</h1>
    <nav className="flex gap-6">
      <a href="/" className="text-gray-600 hover:text-indigo-500 transition-colors">Dashboard</a>
      <a href="/biblioteca" className="text-gray-600 hover:text-indigo-500 transition-colors">Biblioteca</a>
      <a href="/novo" className="text-gray-600 hover:text-indigo-500 transition-colors">Adicionar Livro</a>
    </nav>
  </div>
</header>
