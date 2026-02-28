import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { DollarSign } from "lucide-react";

interface WritingType {
  name: string;
  description: string;
  pay: string;
}

interface TabData {
  id: string;
  label: string;
  types: WritingType[];
}

export default function WritingSkillsTabs() {
  const tabsData: TabData[] = [
    {
      id: "marketing",
      label: "Marketing & Sales Writing",
      types: [
        {
          name: "Copywriting",
          description: "Persuasive writing for ads, emails, and landing pages.",
          pay: "~$72,270/yr"
        },
        {
          name: "Content Writing",
          description: "Blog posts and articles to attract audiences.",
          pay: "~$30/hr or $95k/yr"
        },
        {
          name: "Social Media Writing",
          description: "Engaging posts for Instagram, X, LinkedIn.",
          pay: "~$40/hr"
        },
        {
          name: "SEO Writing",
          description: "Content optimized for search engines.",
          pay: "Varies"
        }
      ]
    },
    {
      id: "business",
      label: "Business & Technical Writing",
      types: [
        {
          name: "Technical Writing",
          description: "User manuals, guides, white papers.",
          pay: "~$77k+/yr or $44/hr"
        },
        {
          name: "Ghostwriting",
          description: "Writing books/speeches credited to others.",
          pay: "~$55k/yr"
        },
        {
          name: "Grant Writing",
          description: "Proposals for non-profits to secure funding.",
          pay: "$35-$125+/hr"
        },
        {
          name: "PR Writing",
          description: "Press releases and media communications.",
          pay: "Varies"
        }
      ]
    },
    {
      id: "journalism",
      label: "Journalism & Editorial Writing",
      types: [
        {
          name: "Article/News Writing",
          description: "Reporting for newspapers and magazines.",
          pay: "$0.25-$1.00/word"
        },
        {
          name: "Film Critic",
          description: "Reviewing films for publications.",
          pay: "Varies"
        },
        {
          name: "Literary Writing",
          description: "Fiction, poetry, creative nonfiction.",
          pay: "$20-$500 per piece"
        }
      ]
    },
    {
      id: "creative",
      label: "Creative & Publishing",
      types: [
        {
          name: "Author (Self-Publishing)",
          description: "Writing and selling your own books.",
          pay: "35%-70% royalties"
        },
        {
          name: "Screenwriting/Playwriting",
          description: "Scripts for film, TV, or theater.",
          pay: "Varies"
        },
        {
          name: "Speechwriting",
          description: "Composing speeches for leaders.",
          pay: "Varies"
        },
        {
          name: "Copy Editing",
          description: "Correcting grammar and style.",
          pay: "~$39,500/yr"
        }
      ]
    }
  ];

  return (
    <div className="writing-skills-section py-12">
      <Tabs defaultValue="marketing" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
          {tabsData.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="text-sm">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabsData.map((tab) => (
          <TabsContent key={tab.id} value={tab.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tab.types.map((type, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-slate-200 hover:border-orange-300">
                  <CardHeader>
                    <CardTitle className="text-lg">{type.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {type.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                      <DollarSign className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-semibold text-blue-700">
                        {type.pay}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
