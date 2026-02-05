"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Lightbulb,
  FlaskConical,
  BarChart3,
  Presentation,
  Target,
  Download,
} from "lucide-react";
import Link from "next/link";
import { HeroIllustration } from "./hero-illustration";

const roadmapSteps = [
  {
    icon: Lightbulb,
    title: "Тема",
    description: "Выбери направление",
  },
  {
    icon: Target,
    title: "Гипотеза",
    description: "Сформулируй предположение",
  },
  {
    icon: FlaskConical,
    title: "Методика",
    description: "Спланируй подход",
  },
  {
    icon: BarChart3,
    title: "Результаты",
    description: "Проанализируй данные",
  },
  {
    icon: Presentation,
    title: "Защита",
    description: "Представь работу",
  },
];

const quickLinks = [
  {
    title: "Проект vs Исследование",
    description: "Пойми ключевые различия",
    href: "/comparison",
    color: "bg-indigo-600",
  },
  {
    title: "Структура работы",
    description: "Изучи 9 обязательных шагов",
    href: "/structure",
    color: "bg-indigo-500",
  },
  {
    title: "ГОСТ и Оформление",
    description: "Освой стандарты документов",
    href: "/formatting",
    color: "bg-violet-600",
  },
  {
    title: "Генератор Списка",
    description: "Создай список литературы",
    href: "/references",
    color: "bg-purple-600",
  },
  {
    title: "Скачать примеры",
    description: "Готовые образцы работ",
    href: "https://disk.yandex.ru/d/AgnrXY2vXTr2Kg",
    color: "bg-emerald-600",
    isExternal: true,
  },
];

export function DashboardContent() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left lg:justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Преврати идею в{" "}
            <span className="text-indigo-600">
              идеальный проект
            </span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            Твой помощник для подготовки к научной конференции. Следуй плану, изучи структуру и успешно защити свою работу.
          </p>
          <Link href="/structure">
            <Button size="lg" className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/25">
              Начать подготовку
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        {/* Floating Elements Illustration */}
        <HeroIllustration />
      </div>

      {/* Roadmap Section */}
      <div>
        <h2 className="mb-6 text-center text-2xl font-semibold text-foreground">
          Твой путь к успеху
        </h2>
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-indigo-200 md:block" />

          <div className="grid gap-4 md:grid-cols-5">
            {roadmapSteps.map((step, index) => (
              <div key={step.title} className="relative">
                <Card className="border-border bg-card transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10">
                  <CardContent className="p-5 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 shadow-lg shadow-indigo-500/25">
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {index < roadmapSteps.length - 1 && (
                  <div className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                    <ArrowRight className="h-4 w-4 text-indigo-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="mb-6 text-center text-2xl font-semibold text-foreground">
          С чего начать?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {quickLinks.map((link) => {
            const isExternal = "isExternal" in link && link.isExternal;
            const CardComponent = (
              <Card key={link.title} className="group h-full border-border bg-card transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10">
                <CardContent className="p-5">
                  <div className={`mb-4 h-2 w-12 rounded-full ${link.color}`} />
                  <h3 className="mb-1 font-semibold text-foreground">
                    {link.title}
                  </h3>
                  <p className="mb-3 text-sm text-muted-foreground">
                    {link.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-indigo-600 group-hover:text-violet-600">
                    {isExternal ? (
                      <>
                        Скачать <Download className="ml-1 h-3 w-3" />
                      </>
                    ) : (
                      <>
                        Подробнее <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </CardContent>
              </Card>
            );

            return isExternal ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {CardComponent}
              </a>
            ) : (
              <Link key={link.href} href={link.href}>
                {CardComponent}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
