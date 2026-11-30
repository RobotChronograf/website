import TrustPage from '../../../components/TrustPage'
import {getTrustPage} from '../../../lib/editorial/trust.mjs'
import {trustPageMetadata} from '../../../lib/seo/policy.mjs'
const page=getTrustPage('/authors/pasquale-ranieri')
export const metadata=trustPageMetadata(page)
export default function Page(){return <TrustPage page={page}/>}
