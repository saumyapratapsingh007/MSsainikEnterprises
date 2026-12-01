"use client";
import dynamic from 'next/dynamic';
const Scene = dynamic(()=>import('./JourneyScene'),{ssr:false,loading:()=> <p>Farm → Sorting → Grinding → Packing → Your kitchen</p>});
export default function Journey(){return <div><p>Follow an illustrated journey from a farmer’s harvest, through sorting, grinding and packing, to the finished masala box.</p><Scene/></div>;}
