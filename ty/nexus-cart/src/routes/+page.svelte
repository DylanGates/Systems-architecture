<script lang="ts">
</script>

<div class="max-w-4xl mx-auto px-8 py-20 text-center">
    <h1 class="text-6xl font-black tracking-tighter text-gray-900 mb-6">
        The State <span class="text-blue-600 italic">Duel</span>
    </h1>
    <p class="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
        Compare "Enterprise Boilerplate" against "Native Simplicity" in Svelte 5. 
        Both versions use the exact same UI components but different state engines.
    </p>

    <div class="grid md:grid-cols-2 gap-8">
        <a 
            href="/checkout-a" 
            class="group p-8 rounded-3xl border-2 border-gray-100 bg-white hover:border-gray-200 hover:shadow-xl transition-all text-left"
        >
            <div class="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">🏢</div>
            <h2 class="text-2xl font-bold mb-2">Version A: Redux</h2>
            <p class="text-gray-500 text-sm leading-relaxed">
                Uses Redux Toolkit, Slices, and a Svelte-Redux bridge. Demonstrates 
                the standard React-ecosystem approach adapted for Svelte.
            </p>
        </a>

        <a 
            href="/checkout-b" 
            class="group p-8 rounded-3xl border-2 border-blue-50 bg-blue-50/30 hover:border-blue-200 hover:shadow-xl transition-all text-left"
        >
            <div class="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">⚡</div>
            <h2 class="text-2xl font-bold text-blue-600 mb-2">Version B: Runes</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
                Uses Svelte 5 Runes ($state, $derived). Zero boilerplate, fine-grained 
                reactivity, and native performance without the overhead.
            </p>
        </a>
    </div>

    <div class="mt-24 text-left">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">Technical Breakdown</h2>
        <div class="overflow-hidden rounded-3xl border border-gray-100 shadow-sm">
            <table class="w-full text-sm text-left">
                <thead class="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-widest">
                    <tr>
                        <th class="px-6 py-4">Feature</th>
                        <th class="px-6 py-4">Version A: Redux</th>
                        <th class="px-6 py-4">Version B: Runes</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    <tr>
                        <td class="px-6 py-4 font-semibold text-gray-900">Reactivity</td>
                        <td class="px-6 py-4 text-gray-600">Object-level (Coarse)</td>
                        <td class="px-6 py-4 text-blue-600 font-medium">Fine-grained (Signals)</td>
                    </tr>
                    <tr>
                        <td class="px-6 py-4 font-semibold text-gray-900">Boilerplate</td>
                        <td class="px-6 py-4 text-gray-600">High (Slices, Types, Bridge)</td>
                        <td class="px-6 py-4 text-blue-600 font-medium">Zero (Pure JS Classes)</td>
                    </tr>
                    <tr>
                        <td class="px-6 py-4 font-semibold text-gray-900">Updates</td>
                        <td class="px-6 py-4 text-gray-600">dispatch(action)</td>
                        <td class="px-6 py-4 text-blue-600 font-medium">Direct Mutation</td>
                    </tr>
                    <tr>
                        <td class="px-6 py-4 font-semibold text-gray-900">Complexity</td>
                        <td class="px-6 py-4 text-gray-600">O(N) boilerplate setup</td>
                        <td class="px-6 py-4 text-blue-600 font-medium">O(1) native setup</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="mt-20 pt-10 border-t border-gray-100 flex flex-wrap justify-center gap-12">
        <div class="text-center">
            <div class="text-2xl font-bold text-gray-900">Svelte 5</div>
            <div class="text-xs text-gray-400 uppercase tracking-widest font-bold">Compiler</div>
        </div>
        <div class="text-center">
            <div class="text-2xl font-bold text-gray-900">RTK</div>
            <div class="text-xs text-gray-400 uppercase tracking-widest font-bold">State Engine</div>
        </div>
        <div class="text-center">
            <div class="text-2xl font-bold text-gray-900">Tailwind 4</div>
            <div class="text-xs text-gray-400 uppercase tracking-widest font-bold">Styling</div>
        </div>
    </div>
</div>
