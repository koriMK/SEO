import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { BarChart3, FileText, Users, Eye, LogOut, Plus } from "lucide-react";
import { isAuthenticated, removeToken } from "../../lib/auth";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    checkAuth();
    loadData();
  }, [navigate]);

  const checkAuth = async () => {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
      navigate("/admin/login");
    }
  };

  const loadData = () => {
    const savedArticles = JSON.parse(localStorage.getItem("blogArticles") || "[]");
    const savedActivities = JSON.parse(localStorage.getItem("siteActivities") || "[]");
    setArticles(savedArticles);
    setActivities(savedActivities);
  };

  const handleLogout = () => {
    removeToken();
    navigate("/admin/login");
  };

  const deleteArticle = (id: string) => {
    const updated = articles.filter(a => a.id !== id);
    localStorage.setItem("blogArticles", JSON.stringify(updated));
    setArticles(updated);
  };

  const stats = [
    { label: "Total Articles", value: articles.length, icon: FileText },
    { label: "Page Views", value: "1,234", icon: Eye },
    { label: "Active Users", value: "89", icon: Users },
    { label: "Conversions", value: "23", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">Admin Dashboard</h1>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="articles" className="w-full">
          <TabsList>
            <TabsTrigger value="articles">Blog Articles</TabsTrigger>
            <TabsTrigger value="activities">Site Activities</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Blog Articles</CardTitle>
                <Link to="/admin/add-article">
                  <Button className="bg-gradient-to-r from-orange-600 to-amber-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Article
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {articles.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No articles yet. Add your first article!</p>
                ) : (
                  <div className="space-y-4">
                    {articles.map((article) => (
                      <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">{article.title}</h3>
                          <p className="text-sm text-slate-600">{article.category} • {article.date}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="destructive" size="sm" onClick={() => deleteArticle(article.id)}>
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activities" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                {activities.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No activities recorded yet.</p>
                ) : (
                  <div className="space-y-3">
                    {activities.map((activity, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 border-l-4 border-orange-500 bg-slate-50">
                        <div className="flex-1">
                          <p className="font-medium">{activity.action}</p>
                          <p className="text-sm text-slate-600">{activity.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
