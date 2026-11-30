import 'server-only'
import {cache} from 'react'
import {createEditorialDelivery,LIST_RPC,GET_RPC} from './editorial-v1.mjs'
// Deliberately disconnected. No env switch, credentials or runtime database call.
// The real CMS adapter requires explicit owner review and authenticated acceptance.
const delivery=createEditorialDelivery(async name=>{
 if(name===LIST_RPC)return []
 if(name===GET_RPC)return null
 throw Error('Unexpected editorial RPC')
})
export const articles={list:cache(delivery.list),get:cache(delivery.get)}
