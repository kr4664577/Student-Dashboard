import { createClient } from '@supabase/supabase-js';

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Mock courses to fall back to if credentials are missing or the database connection fails
export const MOCK_COURSES: Course[] = [
  {
    id: 'mock-1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    title: 'Framer Motion Masterclass',
    progress: 40,
    icon_name: 'Sparkles',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    title: 'Next.js Production Architectures',
    progress: 90,
    icon_name: 'Cpu',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    title: 'Tailwind Responsive Design',
    progress: 100,
    icon_name: 'Layers',
    created_at: new Date().toISOString(),
  },
];

/**
 * Fetches the courses list.
 * If Supabase variables are not set or database lookup fails,
 * it returns the fallback mock data and details the error.
 */
export async function getCourses(): Promise<{ data: Course[]; error: string | null; isFallback: boolean }> {
  const isDefaultUrl = !supabaseUrl || supabaseUrl.includes('your-supabase-project');
  const isDefaultKey = !supabaseAnonKey || supabaseAnonKey.includes('your-supabase-anon-key');

  if (isDefaultUrl || isDefaultKey) {
    return {
      data: MOCK_COURSES,
      error: 'Supabase credentials are not configured in environment variables.',
      isFallback: true,
    };
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false }
    });

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      return {
        data: MOCK_COURSES,
        error: `Database error: ${error.message}`,
        isFallback: true,
      };
    }

    return {
      data: (data as Course[]) || MOCK_COURSES,
      error: null,
      isFallback: false,
    };
  } catch (err: any) {
    return {
      data: MOCK_COURSES,
      error: `Network connection failed: ${err.message || err}`,
      isFallback: true,
    };
  }
}
