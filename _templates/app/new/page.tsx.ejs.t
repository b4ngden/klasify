---
to: src/app/(dashboard)/<%= name %>/page.tsx
---

import <%= h.changeCase.pascal(name) %>Page from "../../../../component/page/(dashboard)/<%= name %>";

export default function Page() {
    return <<%= h.changeCase.pascal(name) %>Page />;
}