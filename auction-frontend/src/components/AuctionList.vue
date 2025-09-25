<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { AuctionItemDto, AuctionItemType } from '../types'
import { fetchItems } from '../api'

const items = ref<AuctionItemDto[]>([])
const loading = ref(false)
const q = ref('')               // description
const t = ref<AuctionItemType|''>('') // type
const max = ref<string>('')     // successfulBid < max

async function load(){
  loading.value = true
  try{
    items.value = await fetchItems({
      description: q.value || undefined,
      type: (t.value as AuctionItemType) || undefined,
      maxSuccessfulBid: max.value ? Number(max.value) : undefined
    })
  } finally { loading.value = false }
}
onMounted(load)
</script>

<template>
  <div class="max-w-5xl mx-auto p-6 space-y-6">
    <h1 class="text-2xl font-semibold">Auction Items (Lab 9.3)</h1>

    <div class="grid sm:grid-cols-3 gap-3">
      <input v-model="q" @keyup.enter="load" placeholder="Search description..."
             class="border rounded-xl px-3 py-2" />
      <select v-model="t" class="border rounded-xl px-3 py-2">
        <option value="">All types</option>
        <option>ELECTRONICS</option><option>BOOKS</option>
        <option>TOYS</option><option>ART</option><option>FURNITURE</option>
      </select>
      <input v-model="max" @keyup.enter="load" placeholder="Successful bid < (e.g. 5000)"
             class="border rounded-xl px-3 py-2" />
    </div>

    <div class="flex gap-3">
      <button @click="load" :disabled="loading"
              class="px-4 py-2 rounded-xl bg-black text-white disabled:opacity-50">
        {{ loading ? 'Loading...' : 'Search' }}
      </button>
      <button @click="q=''; t=''; max=''; load()"
              class="px-4 py-2 rounded-xl border">Reset</button>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border">
        <thead class="bg-gray-50">
          <tr>
            <th class="p-2 border">ID</th>
            <th class="p-2 border">Description</th>
            <th class="p-2 border">Type</th>
            <th class="p-2 border">Bids</th>
            <th class="p-2 border">Successful Bid</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in items" :key="it.id" class="odd:bg-white even:bg-gray-50">
            <td class="p-2 border">{{ it.id }}</td>
            <td class="p-2 border">{{ it.description }}</td>
            <td class="p-2 border">{{ it.type }}</td>
            <td class="p-2 border">{{ it.bidsCount }}</td>
            <td class="p-2 border">
              <span v-if="it.successfulBidAmount !== null">{{ it.successfulBidAmount.toLocaleString() }}</span>
              <span v-else class="text-gray-400">—</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
