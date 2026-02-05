"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Copy, Check, BookOpen, Globe, FileText } from "lucide-react";

interface BookFields {
  author: string;
  title: string;
  city: string;
  publisher: string;
  year: string;
  pages: string;
}

interface WebsiteFields {
  author: string;
  title: string;
  siteName: string;
  url: string;
  accessDate: string;
}

interface ArticleFields {
  author: string;
  title: string;
  journalName: string;
  year: string;
  volume: string;
  issue: string;
  pages: string;
}

export function ReferencesContent() {
  const [copied, setCopied] = useState(false);
  const [bookFields, setBookFields] = useState<BookFields>({
    author: "",
    title: "",
    city: "",
    publisher: "",
    year: "",
    pages: "",
  });
  const [websiteFields, setWebsiteFields] = useState<WebsiteFields>({
    author: "",
    title: "",
    siteName: "",
    url: "",
    accessDate: "",
  });
  const [articleFields, setArticleFields] = useState<ArticleFields>({
    author: "",
    title: "",
    journalName: "",
    year: "",
    volume: "",
    issue: "",
    pages: "",
  });

  const generateBookReference = () => {
    const { author, title, city, publisher, year, pages } = bookFields;
    if (!author || !title || !year) return "";
    let ref = `${author}. ${title}`;
    if (city || publisher) {
      ref += ` — ${city}${city && publisher ? ": " : ""}${publisher}`;
    }
    if (year) ref += `, ${year}`;
    if (pages) ref += `. — ${pages} с.`;
    return ref;
  };

  const generateWebsiteReference = () => {
    const { author, title, siteName, url, accessDate } = websiteFields;
    if (!title || !url) return "";
    let ref = author ? `${author}. ` : "";
    ref += title;
    if (siteName) ref += ` // ${siteName}`;
    ref += `. — URL: ${url}`;
    if (accessDate) ref += ` (дата обращения: ${accessDate})`;
    return ref;
  };

  const generateArticleReference = () => {
    const { author, title, journalName, year, volume, issue, pages } =
      articleFields;
    if (!author || !title || !journalName) return "";
    let ref = `${author}. ${title} // ${journalName}`;
    if (year) ref += `. — ${year}`;
    if (volume) ref += `. — Т. ${volume}`;
    if (issue) ref += `, № ${issue}`;
    if (pages) ref += `. — С. ${pages}`;
    return ref;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
          Генератор списка литературы
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Создавай правильно оформленные библиографические записи по ГОСТу. 
          Выбери тип источника и заполни данные.
        </p>
      </div>

      <Tabs defaultValue="book" className="space-y-6">
        <TabsList className="mx-auto grid w-full max-w-md grid-cols-3 bg-secondary">
          <TabsTrigger value="book" className="gap-2 data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <BookOpen className="h-4 w-4" />
            Книга
          </TabsTrigger>
          <TabsTrigger value="website" className="gap-2 data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <Globe className="h-4 w-4" />
            Сайт
          </TabsTrigger>
          <TabsTrigger value="article" className="gap-2 data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
            <FileText className="h-4 w-4" />
            Статья
          </TabsTrigger>
        </TabsList>

        {/* Book Tab */}
        <TabsContent value="book">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Данные книги
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="book-author" className="text-foreground">Автор(ы)</Label>
                    <Input
                      id="book-author"
                      placeholder="Иванов И.И."
                      value={bookFields.author}
                      onChange={(e) =>
                        setBookFields({ ...bookFields, author: e.target.value })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="book-year" className="text-foreground">Год</Label>
                    <Input
                      id="book-year"
                      placeholder="2024"
                      value={bookFields.year}
                      onChange={(e) =>
                        setBookFields({ ...bookFields, year: e.target.value })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="book-title" className="text-foreground">Название книги</Label>
                  <Input
                    id="book-title"
                    placeholder="Введение в физику"
                    value={bookFields.title}
                    onChange={(e) =>
                      setBookFields({ ...bookFields, title: e.target.value })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="book-city" className="text-foreground">Город</Label>
                    <Input
                      id="book-city"
                      placeholder="Москва"
                      value={bookFields.city}
                      onChange={(e) =>
                        setBookFields({ ...bookFields, city: e.target.value })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="book-publisher" className="text-foreground">Издательство</Label>
                    <Input
                      id="book-publisher"
                      placeholder="Наука"
                      value={bookFields.publisher}
                      onChange={(e) =>
                        setBookFields({
                          ...bookFields,
                          publisher: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="book-pages" className="text-foreground">Количество страниц</Label>
                  <Input
                    id="book-pages"
                    placeholder="256"
                    value={bookFields.pages}
                    onChange={(e) =>
                      setBookFields({ ...bookFields, pages: e.target.value })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Готовая ссылка
                </CardTitle>
              </CardHeader>
              <CardContent>
                {generateBookReference() ? (
                  <div className="space-y-4">
                    <Alert className="border-indigo-200 bg-indigo-50">
                      <AlertDescription className="font-mono text-sm text-foreground">
                        {generateBookReference()}
                      </AlertDescription>
                    </Alert>
                    <Button
                      onClick={() => copyToClipboard(generateBookReference())}
                      className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Скопировано!" : "Скопировать"}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Заполни хотя бы автора, название и год для генерации ссылки.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Website Tab */}
        <TabsContent value="website">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Данные сайта
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="web-author" className="text-foreground">Автор (необязательно)</Label>
                  <Input
                    id="web-author"
                    placeholder="Петров П.П."
                    value={websiteFields.author}
                    onChange={(e) =>
                      setWebsiteFields({
                        ...websiteFields,
                        author: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <Label htmlFor="web-title" className="text-foreground">Название страницы</Label>
                  <Input
                    id="web-title"
                    placeholder="Как написать исследовательскую работу"
                    value={websiteFields.title}
                    onChange={(e) =>
                      setWebsiteFields({
                        ...websiteFields,
                        title: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <Label htmlFor="web-site" className="text-foreground">Название сайта</Label>
                  <Input
                    id="web-site"
                    placeholder="Портал научного образования"
                    value={websiteFields.siteName}
                    onChange={(e) =>
                      setWebsiteFields({
                        ...websiteFields,
                        siteName: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <Label htmlFor="web-url" className="text-foreground">URL</Label>
                  <Input
                    id="web-url"
                    placeholder="https://example.com/article"
                    value={websiteFields.url}
                    onChange={(e) =>
                      setWebsiteFields({ ...websiteFields, url: e.target.value })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <Label htmlFor="web-date" className="text-foreground">Дата обращения</Label>
                  <Input
                    id="web-date"
                    placeholder="15.01.2024"
                    value={websiteFields.accessDate}
                    onChange={(e) =>
                      setWebsiteFields({
                        ...websiteFields,
                        accessDate: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Готовая ссылка
                </CardTitle>
              </CardHeader>
              <CardContent>
                {generateWebsiteReference() ? (
                  <div className="space-y-4">
                    <Alert className="border-indigo-200 bg-indigo-50">
                      <AlertDescription className="font-mono text-sm break-all text-foreground">
                        {generateWebsiteReference()}
                      </AlertDescription>
                    </Alert>
                    <Button
                      onClick={() =>
                        copyToClipboard(generateWebsiteReference())
                      }
                      className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Скопировано!" : "Скопировать"}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Заполни хотя бы название и URL для генерации ссылки.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Article Tab */}
        <TabsContent value="article">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Данные статьи
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="art-author" className="text-foreground">Автор(ы)</Label>
                    <Input
                      id="art-author"
                      placeholder="Сидоров С.С."
                      value={articleFields.author}
                      onChange={(e) =>
                        setArticleFields({
                          ...articleFields,
                          author: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="art-year" className="text-foreground">Год</Label>
                    <Input
                      id="art-year"
                      placeholder="2024"
                      value={articleFields.year}
                      onChange={(e) =>
                        setArticleFields({
                          ...articleFields,
                          year: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="art-title" className="text-foreground">Название статьи</Label>
                  <Input
                    id="art-title"
                    placeholder="Новые методы анализа данных"
                    value={articleFields.title}
                    onChange={(e) =>
                      setArticleFields({
                        ...articleFields,
                        title: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <Label htmlFor="art-journal" className="text-foreground">Название журнала</Label>
                  <Input
                    id="art-journal"
                    placeholder="Журнал прикладных наук"
                    value={articleFields.journalName}
                    onChange={(e) =>
                      setArticleFields({
                        ...articleFields,
                        journalName: e.target.value,
                      })
                    }
                    className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="art-vol" className="text-foreground">Том</Label>
                    <Input
                      id="art-vol"
                      placeholder="12"
                      value={articleFields.volume}
                      onChange={(e) =>
                        setArticleFields({
                          ...articleFields,
                          volume: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="art-issue" className="text-foreground">Номер</Label>
                    <Input
                      id="art-issue"
                      placeholder="3"
                      value={articleFields.issue}
                      onChange={(e) =>
                        setArticleFields({
                          ...articleFields,
                          issue: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="art-pages" className="text-foreground">Страницы</Label>
                    <Input
                      id="art-pages"
                      placeholder="45-52"
                      value={articleFields.pages}
                      onChange={(e) =>
                        setArticleFields({
                          ...articleFields,
                          pages: e.target.value,
                        })
                      }
                      className="mt-1 border-border bg-secondary/30 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  Готовая ссылка
                </CardTitle>
              </CardHeader>
              <CardContent>
                {generateArticleReference() ? (
                  <div className="space-y-4">
                    <Alert className="border-indigo-200 bg-indigo-50">
                      <AlertDescription className="font-mono text-sm text-foreground">
                        {generateArticleReference()}
                      </AlertDescription>
                    </Alert>
                    <Button
                      onClick={() =>
                        copyToClipboard(generateArticleReference())
                      }
                      className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Скопировано!" : "Скопировать"}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Заполни хотя бы автора, название и журнал для генерации ссылки.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Examples Section */}
      <Card className="border-indigo-200 bg-indigo-50">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">
            Примеры оформления по ГОСТу
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="mb-2 font-medium text-foreground">Книга:</h4>
            <p className="font-mono text-sm text-muted-foreground">
              Иванов И.И. Основы программирования — Москва: Наука, 2023. — 320 с.
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-medium text-foreground">Интернет-источник:</h4>
            <p className="font-mono text-sm text-muted-foreground break-all">
              Петров П.П. Методы исследования // Научный портал. — URL: https://science.ru/methods (дата обращения: 10.01.2024)
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-medium text-foreground">Статья:</h4>
            <p className="font-mono text-sm text-muted-foreground">
              Сидоров С.С. Анализ данных в науке // Журнал науки. — 2023. — Т. 5, № 2. — С. 15-28
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
