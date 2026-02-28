import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { supabase, BlogPost as BlogPostType } from "../../lib/supabase";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "../components/ui/button";
import LoadingSpinner from "../components/LoadingSpinner";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [slug]);

  const loadPost = async () => {
    try {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();
      
      setPost(data);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!post) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">Post not found</h1>
      <Link to="/blog">
        <Button>Back to Blog</Button>
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/blog">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Button>
        </Link>

        <div className="mb-6">
          <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
            {post.category}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>

        <div className="flex items-center gap-6 mb-8 text-slate-600">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-semibold">
              {post.author.charAt(0)}
            </div>
            <span>{post.author}</span>
          </div>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {post.read_time}
          </span>
        </div>

        <ImageWithFallback
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover rounded-2xl mb-8"
        />

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-slate-600 mb-8">{post.excerpt}</p>
          <div className="whitespace-pre-wrap">{post.content}</div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200">
          <Button className="bg-gradient-to-r from-orange-600 to-amber-600">
            <Share2 className="h-4 w-4 mr-2" />
            Share Article
          </Button>
        </div>
      </article>
    </div>
  );
}
