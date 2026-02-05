"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FlaskConical,
  Package,
  Target,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const researchFeatures = [
  {
    icon: Lightbulb,
    title: "Фокус на новое знание",
    description:
      "Главная цель - открыть что-то новое, доказать или опровергнуть теорию, расширить понимание в определённой области.",
  },
  {
    icon: Target,
    title: "Гипотеза",
    description:
      "Начинается с чёткой гипотезы, которая будет проверяться с помощью строгой методологии.",
  },
  {
    icon: FlaskConical,
    title: "Экспериментальный подход",
    description:
      "Включает контролируемые эксперименты, сбор данных и статистический анализ для подтверждения выводов.",
  },
];

const projectFeatures = [
  {
    icon: Package,
    title: "Фокус на продукт",
    description:
      "Главная цель - создать что-то конкретное: устройство, приложение, модель или решение.",
  },
  {
    icon: CheckCircle2,
    title: "Конкретный результат",
    description:
      "Успех измеряется тем, работает ли продукт как задумано и соответствует ли он требованиям.",
  },
  {
    icon: ArrowRight,
    title: "Практическое применение",
    description:
      "Акцент на реальном использовании и на том, как продукт может решать реальные проблемы.",
  },
];

const comparisonTable = [
  {
    aspect: "Главная цель",
    research: "Получить новое знание",
    project: "Создать работающий продукт",
  },
  {
    aspect: "Отправная точка",
    research: "Гипотеза или вопрос",
    project: "Проблема для решения",
  },
  {
    aspect: "Методология",
    research: "Научный метод, эксперименты",
    project: "Инженерия, прототипирование",
  },
  {
    aspect: "Результат",
    research: "Выводы, данные, анализ",
    project: "Функциональный продукт/решение",
  },
  {
    aspect: "Критерий успеха",
    research: "Гипотеза подтверждена/опровергнута",
    project: "Продукт работает как задумано",
  },
  {
    aspect: "Ключевой раздел",
    research: "Гипотеза и Эксперимент",
    project: "Разработка и Реализация",
  },
];

export function ComparisonContent() {
  const [showResearch, setShowResearch] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
          Проект vs Исследование
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Понимание различий критически важно для правильной структуры твоей работы. 
          Выбери тип, чтобы узнать подробности.
        </p>
      </div>

      {/* Toggle Switch */}
      <div className="flex items-center justify-center">
        <div className="inline-flex rounded-xl border border-border bg-card p-1 shadow-sm">
          <button
            onClick={() => setShowResearch(false)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all",
              !showResearch
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Package className="h-4 w-4" />
            Проект
          </button>
          <button
            onClick={() => setShowResearch(true)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all",
              showResearch
                ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FlaskConical className="h-4 w-4" />
            Исследование
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div>
        <div className="mb-4 flex items-center justify-center gap-2">
          <Badge
            className={cn(
              "text-sm text-white",
              showResearch
                ? "bg-violet-600"
                : "bg-indigo-600"
            )}
          >
            {showResearch ? "Исследовательская работа" : "Школьный проект"}
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {(showResearch ? researchFeatures : projectFeatures).map((feature) => (
            <Card
              key={feature.title}
              className="border-border bg-card transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <CardHeader className="pb-2">
                <div className={cn(
                  "mb-2 flex h-10 w-10 items-center justify-center rounded-lg",
                  showResearch 
                    ? "bg-violet-500/15" 
                    : "bg-indigo-500/15"
                )}>
                  <feature.icon className={cn(
                    "h-5 w-5",
                    showResearch ? "text-violet-600" : "text-indigo-600"
                  )} />
                </div>
                <CardTitle className="text-base text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div>
        <h2 className="mb-4 text-center text-xl font-semibold text-foreground">
          Сравнение по пунктам
        </h2>
        <Card className="overflow-hidden border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="p-4 text-left text-sm font-semibold text-foreground">
                    Аспект
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-violet-600">
                    Исследование
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-indigo-600">
                    Проект
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, index) => (
                  <tr
                    key={row.aspect}
                    className={cn(
                      "border-b border-border last:border-0",
                      index % 2 === 0 ? "bg-card" : "bg-secondary/30"
                    )}
                  >
                    <td className="p-4 text-sm font-medium text-foreground">
                      {row.aspect}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {row.research}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {row.project}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
