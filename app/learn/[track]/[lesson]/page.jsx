import {notFound} from 'next/navigation';
import {lessons} from '@/lib/seed-content';
import LessonClient from '@/components/LessonClient';
export function generateStaticParams(){return lessons.map(lesson=>({track:lesson.trackId,lesson:lesson.slug}));}
export async function generateMetadata({params}){const{lesson:slug}=await params;const lesson=lessons.find(item=>item.slug===slug);return lesson?{title:lesson.seoTitle,description:lesson.description,alternates:{canonical:`/learn/${lesson.trackId}/${lesson.slug}`}}:{title:'Lesson not found'};}
export default async function LessonPage({params}){const{track,lesson:slug}=await params;const current=lessons.find(item=>item.trackId===track&&item.slug===slug);if(!current)notFound();const trackLessons=lessons.filter(item=>item.trackId===track);const index=trackLessons.findIndex(item=>item.id===current.id);return <LessonClient lesson={current} previous={trackLessons[index-1]} next={trackLessons[index+1]} trackLessons={trackLessons}/>}
