import {currentSeoPolicy,robotsRules} from '../lib/seo/policy.mjs'
export default function robots(){return robotsRules(currentSeoPolicy())}
