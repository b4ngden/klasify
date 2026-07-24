---
to: component/page/(dashboard)/<%= name %>/index.tsx
---

export default function <%= h.changeCase.pascal(name) %>Page() {
    return (
        <>
            <%= h.changeCase.pascal(name) %> Page
        </>
    );
}