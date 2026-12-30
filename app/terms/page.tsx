import { meta } from "@/lib/metadata";
import { Legal } from "@/components/legal";
import { termsSections } from "@/lib/legal";
export const metadata=meta("Terms of Service","Read the Memvey terms of service, including account use, pairing, subscriptions, shared content and deletion.","/terms");
export default function Terms(){return <Legal title="Terms of Service" path="/terms" description="The terms for using Memvey, sharing with a partner and managing your plan." sections={termsSections}/>;}
