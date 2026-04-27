"use client";

import { Gamepad2, MapPin, Clock, Phone, Menu, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface HeaderProps {
  onScrollToBooking: () => void;
  availableSeats: number;
}

export function Header({ onScrollToBooking }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4">
        <div className="max-w-7xl mx-auto ultra-glass rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur-md -z-10" />
              </div>
              <div>
                <h1 className="text-xl font-black text-foreground tracking-tight">
                  JOY<span className="text-primary">HUB</span>
                </h1>
              </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-6 text-sm text-muted-foreground">
                <a
                  href="#"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  Үнэ
                </a>
                <a
                  href="#"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  Бидний тухай
                </a>
                <a
                  href="#"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  Холбоо барих
                </a>
              </nav>

              <div className="h-6 w-px bg-border" />

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>10:00 — 02:00</span>
                </div>
                <div className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+976 88261611</span>
                </div>
              </div>

              <Button onClick={onScrollToBooking} className="font-bold gap-2">
                <Zap className="w-4 h-4" />
                Захиалга хийх
              </Button>
            </div>

            {/* Mobile nav */}
            <div className="flex lg:hidden items-center gap-2">
              <Button
                onClick={onScrollToBooking}
                size="sm"
                className="font-bold gap-2 px-3"
              >
                <Zap className="w-4 h-4" />
                Захиалах
              </Button>

              <Sheet>
                <SheetTrigger asChild>
                  <Button size="icon" variant="outline" className="shrink-0">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-[260px] px-6 py-6">
                  <div className="flex flex-col gap-8">
                    {/* Links */}
                    <nav className="flex flex-col gap-5 text-base">
                      <a
                        href="#"
                        className="font-medium hover:text-primary transition-colors"
                      >
                        Үнэ
                      </a>
                      <a
                        href="#"
                        className="font-medium hover:text-primary transition-colors"
                      >
                        Бидний тухай
                      </a>
                      <a
                        href="#"
                        className="font-medium hover:text-primary transition-colors"
                      >
                        Холбоо барих
                      </a>
                    </nav>

                    {/* Divider */}
                    <div className="border-t" />

                    {/* Info */}
                    <div className="flex flex-col gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary shrink-0" />
                        <span>10:00 — 02:00</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary shrink-0" />
                        <span>+976 88261611</span>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
