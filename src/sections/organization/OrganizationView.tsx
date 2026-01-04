import { useState } from 'react'
import data from '@/../product/sections/organization/data.json'
import type { Client } from '@/../product/sections/organization/types'
import { Organization } from './components/Organization'

export default function OrganizationView() {
    // Local state to enable interactive rate editing in preview
    const [clients, setClients] = useState<Client[]>(data.clients as Client[])

    const handleSetClientRate = (clientId: string, rate: number | null) => {
        setClients(prev =>
            prev.map(client => {
                if (client.id === clientId) {
                    const effectiveRate = rate ?? client.standardRate
                    // Update client and recalculate matter effective rates
                    return {
                        ...client,
                        overrideRate: rate,
                        effectiveRate,
                        matters: client.matters.map(matter => ({
                            ...matter,
                            // Matter effective = matter override > client override > standard
                            effectiveRate: matter.overrideRate ?? effectiveRate,
                        })),
                    }
                }
                return client
            })
        )
        console.log('Set client rate:', clientId, rate)
    }

    const handleSetMatterRate = (matterId: string, rate: number | null) => {
        setClients(prev =>
            prev.map(client => ({
                ...client,
                matters: client.matters.map(matter => {
                    if (matter.id === matterId) {
                        return {
                            ...matter,
                            overrideRate: rate,
                            effectiveRate: rate ?? client.effectiveRate,
                        }
                    }
                    return matter
                }),
            }))
        )
        console.log('Set matter rate:', matterId, rate)
    }

    return (
        <Organization
            clients={clients}
            onSetClientRate={handleSetClientRate}
            onSetMatterRate={handleSetMatterRate}
            onToggleExpand={(clientId) => console.log('Toggle expand:', clientId)}
            onFilterChange={(filter) => console.log('Filter changed:', filter)}
            onSearch={(query) => console.log('Search:', query)}
        />
    )
}
