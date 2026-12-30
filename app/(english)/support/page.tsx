import Link from "next/link";
import { meta,crumbs,faqSchema } from "@/lib/metadata";
import { PageHero,CTA,FAQ,SectionTitle,JsonLd } from "@/components/ui";
import { faqs } from "@/lib/product";
import { SUPPORT_EMAIL } from "@/lib/site";
export const metadata=meta("Memvey Support & Frequently Asked Questions","Get help pairing, using shared to-dos, capturing moments, managing your subscription, location sharing or deleting your Memvey account.","/support");
const supportFaq=[
 ...faqs,
 {q:"How do I add a shared task?",a:"Open the To-dos deck on Today, then choose Add a to-do. You can include a due date and an optional alarm. Either partner can edit, snooze or complete it."},
 {q:"Who can delete a to-do?",a:"Only the person who added the task can delete it. Either partner can finish or edit a task."},
 {q:"Why can’t I capture another moment?",a:"After the introductory trial ends, new capture requires Memvey Together. Check your plan and restore purchases in the app if needed."},
 {q:"Does Private mode make my to-dos private?",a:"No. Private mode applies to Snaps, while the paired to-do list is shared."},
 {q:"How do I turn off location sharing?",a:"Use the location-sharing controls in the app or revoke its location permission in your phone settings. Optional location updates only occur with the app open."},
 {q:"I’m not receiving notifications. What should I do?",a:"Check Memvey’s notification permissions in your phone settings. Ensure alarms have any required permissions. If the issue persists, contact support."},
 {q:"What happens when we unpair?",a:"Future shared content and each partner’s to-dos stop being accessible across the pair. Existing shared chat and prior material are governed by the privacy policy. You can unpair from Settings."},
 {q:"How can I cancel or get a refund?",a:"Open your App Store or Play Store subscription settings to manage or cancel. Request refunds through the store where you purchased."},
 {q:"How do I delete my account?",a:"Go to Settings → Delete Account in Memvey, or contact support from the email associated with the account if you no longer have access. See the Delete account page."}
];
export default function Support(){return <><JsonLd data={[crumbs([{name:"Home",path:"/"},{name:"Support",path:"/support"}]),faqSchema(supportFaq)]}/><PageHero eyebrow="Support" title="We’re here to help." description="Get answers about pairing, your shared list, memories, privacy and Memvey Together."/><section className="section container"><div className="support-card"><div><strong>Email us</strong><p>Tell us what happened, your phone model and your app version. Never send your password.</p></div><a className="button primary" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL} ↗</a></div><div style={{marginTop:35}}><SectionTitle title="Frequently asked questions"/><FAQ items={supportFaq}/></div><div className="related-feature-grid" style={{marginTop:24}}>{[{href:"/privacy",name:"Privacy policy"},{href:"/terms",name:"Terms of service"},{href:"/delete-account",name:"Delete account and data"},{href:"/pricing",name:"Plan and pricing"}].map(x=><Link className="related-feature" href={x.href} key={x.href}><strong>{x.name}</strong><span>↗</span></Link>)}</div></section><CTA campaign="support"/></>;}
