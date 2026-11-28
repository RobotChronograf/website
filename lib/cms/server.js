import 'server-only'
import {createDelivery} from './delivery.mjs'
// There are no environment variables, database credentials, or production calls in CHWEB-0.2.
export const articles=createDelivery({async list(){return []},async get(){return null}})
