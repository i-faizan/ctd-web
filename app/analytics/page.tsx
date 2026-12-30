import type { Metadata } from "next";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";
import "./dashboard.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Private analytics | Memvey",robots:{index:false,follow:false,nocache:true}};
export default function AnalyticsPage(){return <AnalyticsDashboard/>;}
