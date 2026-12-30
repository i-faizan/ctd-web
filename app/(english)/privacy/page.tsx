import { meta } from "@/lib/metadata";
import { Legal } from "@/components/legal";
import { privacySections } from "@/lib/legal";
export const metadata=meta("Privacy Policy","Learn how Memvey handles mobile app data, paired content, shared to-dos, optional location sharing and first-party website usage analytics.","/privacy");
export default function Privacy(){return <Legal title="Privacy Policy" path="/privacy" description="How Memvey handles your information in the app and on this website." sections={privacySections}/>;}
