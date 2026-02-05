"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FormatRule {
  id: string;
  label: string;
  rule: string;
  description: string;
}

const formatRules: FormatRule[] = [
  {
    id: "font",
    label: "Шрифт",
    rule: "Times New Roman, 14pt",
    description: "Стандартный академический шрифт",
  },
  {
    id: "spacing",
    label: "Межстрочный интервал",
    rule: "1.5 строки",
    description: "Полуторный интервал по всему тексту",
  },
  {
    id: "margins",
    label: "Поля",
    rule: "Лево: 3см, Право: 1.5см, Верх/Низ: 2см",
    description: "Левое поле шире для переплёта",
  },
  {
    id: "indent",
    label: "Абзацный отступ",
    rule: "1.25 см",
    description: "Первая строка каждого абзаца",
  },
  {
    id: "alignment",
    label: "Выравнивание",
    rule: "По ширине",
    description: "Текст выровнен по обоим краям",
  },
  {
    id: "page-numbers",
    label: "Нумерация страниц",
    rule: "Внизу по центру, со 2-й страницы",
    description: "Титульный лист считается, но не нумеруется",
  },
];

export function FormattingContent() {
  const [activeRule, setActiveRule] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
          ГОСТ и Оформление
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Освой требования к оформлению по ГОСТу. 
          Наведи курсор на элементы документа, чтобы увидеть конкретные правила.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Document Preview */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Предпросмотр документа
          </h2>
          <Card className="border-border bg-card shadow-lg">
            <CardContent className="p-0">
              <TooltipProvider delayDuration={100}>
                <div
                  className="relative mx-auto aspect-[210/297] max-w-sm overflow-hidden rounded-lg bg-white p-8 shadow-inner"
                  style={{
                    fontFamily: "'Times New Roman', serif",
                  }}
                >
                  {/* Margin indicators */}
                  <div className="absolute left-0 top-0 h-full w-6 bg-indigo-100/60" />
                  <div className="absolute right-0 top-0 h-full w-3 bg-indigo-100/40" />
                  <div className="absolute left-0 top-0 h-4 w-full bg-indigo-100/60" />
                  <div className="absolute bottom-0 left-0 h-4 w-full bg-indigo-100/60" />

                  <div className="relative space-y-4 text-slate-900">
                    {/* Title */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "cursor-pointer rounded p-1 text-center text-sm font-bold transition-colors",
                            activeRule === "font"
                              ? "bg-indigo-100"
                              : "hover:bg-indigo-50"
                          )}
                          onMouseEnter={() => setActiveRule("font")}
                          onMouseLeave={() => setActiveRule(null)}
                        >
                          НАЗВАНИЕ РАБОТЫ
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="font-semibold">Times New Roman, 14pt</p>
                        <p className="text-xs text-muted-foreground">
                          Заголовок жирным, по центру
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Spacing indicator */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "cursor-pointer rounded p-1 text-xs leading-6 transition-colors",
                            activeRule === "spacing"
                              ? "bg-indigo-100"
                              : "hover:bg-indigo-50"
                          )}
                          onMouseEnter={() => setActiveRule("spacing")}
                          onMouseLeave={() => setActiveRule(null)}
                        >
                          <p>
                            Это пример основного текста, демонстрирующий межстрочный интервал в документах.
                          </p>
                          <p className="mt-2">
                            Обрати внимание на интервал 1.5 между строками для читаемости.
                          </p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="font-semibold">Интервал 1.5</p>
                        <p className="text-xs text-muted-foreground">
                          Стандартный интервал для удобства чтения
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Paragraph with indent */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "cursor-pointer rounded p-1 text-xs leading-6 transition-colors",
                            activeRule === "indent"
                              ? "bg-indigo-100"
                              : "hover:bg-indigo-50"
                          )}
                          onMouseEnter={() => setActiveRule("indent")}
                          onMouseLeave={() => setActiveRule(null)}
                        >
                          <p style={{ textIndent: "1.25cm" }}>
                            Каждый новый абзац начинается с отступа 1.25 см. Это помогает визуально разделить мысли.
                          </p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="font-semibold">Отступ абзаца: 1.25см</p>
                        <p className="text-xs text-muted-foreground">
                          Первая строка каждого абзаца с отступом
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Justified text */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "cursor-pointer rounded p-1 text-xs leading-6 transition-colors",
                            activeRule === "alignment"
                              ? "bg-indigo-100"
                              : "hover:bg-indigo-50"
                          )}
                          onMouseEnter={() => setActiveRule("alignment")}
                          onMouseLeave={() => setActiveRule(null)}
                          style={{ textAlign: "justify" }}
                        >
                          <p style={{ textIndent: "1.25cm" }}>
                            Текст выровнен по ширине - по левому и правому краям. Это создаёт аккуратные блоки текста, стандартные для академического письма.
                          </p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="font-semibold">Выравнивание по ширине</p>
                        <p className="text-xs text-muted-foreground">
                          Текст выровнен по обоим полям
                        </p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Page number */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "absolute bottom-4 left-1/2 -translate-x-1/2 cursor-pointer rounded px-2 py-0.5 text-xs transition-colors",
                            activeRule === "page-numbers"
                              ? "bg-indigo-100"
                              : "hover:bg-indigo-50"
                          )}
                          onMouseEnter={() => setActiveRule("page-numbers")}
                          onMouseLeave={() => setActiveRule(null)}
                        >
                          2
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-xs">
                        <p className="font-semibold">Номер страницы</p>
                        <p className="text-xs text-muted-foreground">
                          Внизу по центру, начиная со страницы 2
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  {/* Margin tooltip */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div
                        className={cn(
                          "absolute left-0 top-1/2 h-20 w-6 -translate-y-1/2 cursor-pointer transition-colors",
                          activeRule === "margins"
                            ? "bg-indigo-200"
                            : "hover:bg-indigo-100"
                        )}
                        onMouseEnter={() => setActiveRule("margins")}
                        onMouseLeave={() => setActiveRule(null)}
                      />
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-xs">
                      <p className="font-semibold">Левое поле: 3 см</p>
                      <p className="text-xs text-muted-foreground">
                        Шире для переплёта
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </CardContent>
          </Card>
        </div>

        {/* Rules Reference */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Правила оформления
          </h2>
          <div className="space-y-3">
            {formatRules.map((rule) => (
              <Card
                key={rule.id}
                className={cn(
                  "border-border bg-card transition-all",
                  activeRule === rule.id && "border-indigo-400 shadow-lg shadow-indigo-500/10"
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base text-foreground">
                      {rule.label}
                    </CardTitle>
                    <Badge className="bg-indigo-600 font-mono text-xs text-white">
                      {rule.rule}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {rule.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Tips */}
          <Card className="mt-6 border-indigo-200 bg-indigo-50">
            <CardHeader>
              <CardTitle className="text-base text-foreground">
                Полезные советы
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Настрой шаблон документа заранее, чтобы не переформатировать потом</li>
                <li>Используй стили Word для единообразного оформления заголовков</li>
                <li>Уточни требования твоей школы - они могут отличаться</li>
                <li>Используй автоматическую нумерацию страниц</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
