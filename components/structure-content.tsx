"use client";

import React from "react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

interface StepProps {
  number: number;
  title: string;
  tag?: string;
  tagColor?: string;
  children: React.ReactNode;
}

function StepHeader({ number, title, tag, tagColor }: Omit<StepProps, "children">) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
        {number}
      </span>
      <span className="font-semibold text-foreground">{title}</span>
      {tag && (
        <Badge variant="secondary" className={`ml-2 text-xs ${tagColor}`}>
          {tag}
        </Badge>
      )}
    </div>
  );
}

const titlePageChecklist = [
  "Название конференции",
  "Название работы",
  "ФИО автора и класс",
  "ФИО руководителя и должность",
  "Город и год",
];

export function StructureContent() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [goal, setGoal] = useState("");
  const [tasks, setTasks] = useState(["", "", "", ""]);
  const [hypothesis, setHypothesis] = useState("");

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateTask = (index: number, value: string) => {
    const newTasks = [...tasks];
    newTasks[index] = value;
    setTasks(newTasks);
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
          Структура работы
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          9 обязательных разделов для твоего проекта или исследования. 
          Заполни каждый раздел, чтобы твоя работа соответствовала всем стандартам.
        </p>
      </div>

      {/* Progress indicator */}
      <Card className="border-border bg-indigo-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-indigo-600" />
              <span className="text-sm text-foreground">
                <strong>{completedCount}</strong> из {titlePageChecklist.length} пунктов титульного листа заполнено
              </span>
            </div>
            <div className="h-2 flex-1 rounded-full bg-white">
              <div 
                className="h-2 rounded-full bg-indigo-600 transition-all"
                style={{ width: `${(completedCount / titlePageChecklist.length) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accordion Steps */}
      <Accordion type="single" collapsible className="space-y-3">
        {/* Step 1: Title Page */}
        <AccordionItem
          value="step-1"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={1} title="Титульный лист" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              Титульный лист - это первое впечатление. Убедись, что все обязательные элементы присутствуют:
            </p>
            <div className="space-y-3">
              {titlePageChecklist.map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <Checkbox
                    id={`title-${index}`}
                    checked={checkedItems[`title-${index}`] || false}
                    onCheckedChange={() => toggleCheck(`title-${index}`)}
                    className="border-indigo-300 data-[state=checked]:bg-indigo-600"
                  />
                  <Label
                    htmlFor={`title-${index}`}
                    className="text-sm text-foreground cursor-pointer"
                  >
                    {item}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 2: Table of Contents */}
        <AccordionItem
          value="step-2"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={2} title="Оглавление" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <Alert className="mb-4 border-indigo-200 bg-indigo-50">
              <AlertCircle className="h-4 w-4 text-indigo-600" />
              <AlertDescription className="text-foreground">
                Оглавление должно генерироваться автоматически. В Microsoft Word: Ссылки {">"} Оглавление.
              </AlertDescription>
            </Alert>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Включи все основные разделы с номерами страниц</li>
              <li>Используй единообразные стили заголовков</li>
              <li>Обнови оглавление перед сдачей работы</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Step 3: Introduction */}
        <AccordionItem
          value="step-3"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={3} title="Введение" tag="Актуальность, Проблема" tagColor="text-indigo-600" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              Введение должно содержать три обязательных элемента:
            </p>
            <div className="space-y-4">
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Актуальность
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Почему эта тема важна сегодня? Что делает её достойной изучения?
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Обоснование темы
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Почему ты выбрал именно эту тему? Какой пробел она заполняет?
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Постановка проблемы
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Какую конкретную проблему ты решаешь? Будь точен и сфокусирован.
                  </p>
                </CardContent>
              </Card>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 4: Goal & Tasks */}
        <AccordionItem
          value="step-4"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={4} title="Цель и Задачи" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="space-y-6">
              <div>
                <Label htmlFor="goal" className="mb-2 block text-foreground">
                  Цель работы
                </Label>
                <Textarea
                  id="goal"
                  placeholder="Какова главная цель твоей работы?"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="border-border bg-secondary/30 focus:border-indigo-500"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Цель должна быть конкретной, измеримой и достижимой
                </p>
              </div>
              <div>
                <Label className="mb-2 block text-foreground">
                  Задачи (3-4 обязательно)
                </Label>
                <div className="space-y-3">
                  {tasks.map((task, index) => (
                    <Input
                      key={`task-${index}`}
                      placeholder={`Задача ${index + 1}`}
                      value={task}
                      onChange={(e) => updateTask(index, e.target.value)}
                      className="border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Раздели цель на более мелкие, конкретные задачи
                </p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 5: Hypothesis */}
        <AccordionItem
          value="step-5"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={5} title="Гипотеза" tag="Только для исследований" tagColor="text-violet-600" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <Alert className="mb-4 border-violet-200 bg-violet-50">
              <AlertCircle className="h-4 w-4 text-violet-600" />
              <AlertDescription className="text-foreground">
                Этот раздел обязателен только для исследовательских работ, не для проектов.
              </AlertDescription>
            </Alert>
            <p className="mb-4 text-sm text-muted-foreground">
              <strong>Что ты ожидаешь доказать?</strong> Гипотеза - это обоснованное предположение, которое можно проверить экспериментально.
            </p>
            <div>
              <Label htmlFor="hypothesis" className="mb-2 block text-foreground">
                Твоя гипотеза
              </Label>
              <Textarea
                id="hypothesis"
                placeholder='Пример: "Если повысить температуру воды, то сахар будет растворяться быстрее, так как молекулярное движение усиливается при нагревании."'
                value={hypothesis}
                onChange={(e) => setHypothesis(e.target.value)}
                className="border-border bg-secondary/30 focus:border-violet-500"
                rows={3}
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 6: Methodology */}
        <AccordionItem
          value="step-6"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={6} title="Методика" tag="Оборудование, Реактивы" tagColor="text-indigo-600" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <Alert className="mb-4 border-orange-200 bg-orange-50">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-foreground">
                Это один из самых важных разделов. Будь максимально подробен!
              </AlertDescription>
            </Alert>
            <p className="mb-4 text-sm text-muted-foreground">
              Методика должна включать:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-1 font-semibold text-foreground">
                    Оборудование
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Перечисли все инструменты и приборы
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-1 font-semibold text-foreground">
                    Реактивы
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Химикаты, материалы и расходники
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-1 font-semibold text-foreground">
                    Протоколы
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Пошаговые процедуры
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-1 font-semibold text-foreground">
                    Даты и место
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Когда и где проводилась работа
                  </p>
                </CardContent>
              </Card>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 7: Results */}
        <AccordionItem
          value="step-7"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={7} title="Результаты" tag="Практическая значимость" tagColor="text-indigo-600" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              Представь свои находки чётко и продемонстрируй их значимость:
            </p>
            <div className="space-y-4">
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Данные испытаний
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Включи таблицы, графики и измерения. Сырые данные - в приложения.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Практическая значимость
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Как эти результаты можно применить в реальной жизни?
                  </p>
                </CardContent>
              </Card>
              <Card className="border-indigo-200 bg-indigo-50">
                <CardContent className="p-4">
                  <h4 className="mb-2 font-semibold text-foreground">
                    Теоретическая значимость
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Какой вклад эти результаты вносят в область знаний?
                  </p>
                </CardContent>
              </Card>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Step 8: Conclusions */}
        <AccordionItem
          value="step-8"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={8} title="Выводы" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              Заверши работу чётким резюме:
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" />
                <span>
                  <strong className="text-foreground">
                    Краткое описание продукта/результатов:
                  </strong>{" "}
                  Что ты создал или открыл?
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" />
                <span>
                  <strong className="text-foreground">
                    Достижение целей:
                  </strong>{" "}
                  Все ли задачи выполнены успешно?
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-600" />
                <span>
                  <strong className="text-foreground">Перспективы:</strong>{" "}
                  Как можно развить или улучшить эту работу?
                </span>
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Step 9: References */}
        <AccordionItem
          value="step-9"
          className="rounded-xl border border-border bg-card px-4 shadow-sm"
        >
          <AccordionTrigger className="hover:no-underline">
            <StepHeader number={9} title="Список литературы" />
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="mb-4 text-sm text-muted-foreground">
              Перечисли все источники, использованные в работе. Используй наш генератор для правильного оформления:
            </p>
            <Link href="/references">
              <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
                <LinkIcon className="h-4 w-4" />
                Перейти к генератору списка
              </Button>
            </Link>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
