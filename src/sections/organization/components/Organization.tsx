import { useState } from 'react'
import type { OrganizationProps, AssignmentFilter, Client, Matter } from '@/../product/sections/organization/types'
import { ClientRow } from './ClientRow'
import { RateChangeModal } from './RateChangeModal'
import { Search, Building2, Briefcase, DollarSign } from 'lucide-react'

interface RateEditState {
    isOpen: boolean
    entityType: 'client' | 'matter'
    entityId: string
    entityName: string
    currentRate: number
    pmsRate: number
}

export function Organization({
    clients,
    onSetClientRate,
    onSetMatterRate,
    onToggleExpand,
    onFilterChange,
    onSearch,
}: OrganizationProps) {
    const [searchQuery, setSearchQuery] = useState('')
    const [filter, setFilter] = useState<AssignmentFilter>('all')
    const [expandedClients, setExpandedClients] = useState<Set<string>>(new Set())
    const [rateEdit, setRateEdit] = useState<RateEditState | null>(null)

    // Filter clients based on search
    const filteredClients = clients.filter(client => {
        const searchLower = searchQuery.toLowerCase()
        const clientMatches = client.name.toLowerCase().includes(searchLower) ||
            client.id.toLowerCase().includes(searchLower)
        const matterMatches = client.matters.some(
            m => m.name.toLowerCase().includes(searchLower) || m.id.toLowerCase().includes(searchLower)
        )
        return clientMatches || matterMatches
    })

    // Stats
    const totalClients = clients.length
    const totalMatters = clients.reduce((sum, c) => sum + c.matters.length, 0)
    const assignedMatters = clients.reduce((sum, c) => sum + c.matters.filter(m => m.isAssigned).length, 0)
    const customRates = clients.reduce((sum, c) => {
        const clientCustom = c.effectiveRate !== c.standardRate ? 1 : 0
        const matterCustom = c.matters.filter(m => m.effectiveRate !== m.standardRate).length
        return sum + clientCustom + matterCustom
    }, 0)

    const handleToggleExpand = (clientId: string) => {
        setExpandedClients(prev => {
            const next = new Set(prev)
            if (next.has(clientId)) {
                next.delete(clientId)
            } else {
                next.add(clientId)
            }
            return next
        })
        onToggleExpand?.(clientId)
    }

    const handleFilterChange = (newFilter: AssignmentFilter) => {
        setFilter(newFilter)
        onFilterChange?.(newFilter)
    }

    const handleSearchChange = (query: string) => {
        setSearchQuery(query)
        onSearch?.(query)
    }

    const expandAll = () => {
        setExpandedClients(new Set(clients.map(c => c.id)))
    }

    const collapseAll = () => {
        setExpandedClients(new Set())
    }

    // Modal handlers
    const openClientRateEdit = (client: Client) => {
        setRateEdit({
            isOpen: true,
            entityType: 'client',
            entityId: client.id,
            entityName: client.name,
            currentRate: client.effectiveRate,
            pmsRate: client.standardRate,
        })
    }

    const openMatterRateEdit = (matter: Matter, clientName: string) => {
        setRateEdit({
            isOpen: true,
            entityType: 'matter',
            entityId: matter.id,
            entityName: `${matter.name} (${clientName})`,
            currentRate: matter.effectiveRate,
            pmsRate: matter.standardRate,
        })
    }

    const handleRateConfirm = (newRate: number) => {
        if (!rateEdit) return

        if (rateEdit.entityType === 'client') {
            onSetClientRate?.(rateEdit.entityId, newRate)
        } else {
            onSetMatterRate?.(rateEdit.entityId, newRate)
        }
        setRateEdit(null)
    }

    const handleResetToSync = () => {
        if (!rateEdit) return

        if (rateEdit.entityType === 'client') {
            onSetClientRate?.(rateEdit.entityId, null)
        } else {
            onSetMatterRate?.(rateEdit.entityId, null)
        }
        setRateEdit(null)
    }

    // Find matter for modal
    const findMatter = (matterId: string): { matter: Matter; clientName: string } | null => {
        for (const client of clients) {
            const matter = client.matters.find(m => m.id === matterId)
            if (matter) {
                return { matter, clientName: client.name }
            }
        }
        return null
    }

    return (
        <div className="min-h-full bg-zinc-50 dark:bg-zinc-950">
            {/* Rate Change Modal */}
            {rateEdit && (
                <RateChangeModal
                    isOpen={rateEdit.isOpen}
                    entityName={rateEdit.entityName}
                    entityType={rateEdit.entityType}
                    currentRate={rateEdit.currentRate}
                    pmsRate={rateEdit.pmsRate}
                    onConfirm={handleRateConfirm}
                    onCancel={() => setRateEdit(null)}
                    onResetToSync={rateEdit.currentRate !== rateEdit.pmsRate ? handleResetToSync : undefined}
                />
            )}

            {/* Header */}
            <div className="sticky top-0 z-20 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
                <div className="px-6 py-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                                Rate Management
                            </h1>
                            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                Configure billing rates for clients and matters
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-md bg-teal-50 dark:bg-teal-900/30">
                                    <Building2 size={14} className="text-teal-600 dark:text-teal-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{totalClients}</span>
                                    <span className="text-[10px] text-zinc-500 dark:text-zinc-500 uppercase tracking-wider">Clients</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-800">
                                    <Briefcase size={14} className="text-slate-600 dark:text-slate-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{assignedMatters}/{totalMatters}</span>
                                    <span className="text-[10px] text-zinc-500 dark:text-zinc-500 uppercase tracking-wider">Matters</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-md bg-amber-50 dark:bg-amber-900/30">
                                    <DollarSign size={14} className="text-amber-600 dark:text-amber-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{customRates}</span>
                                    <span className="text-[10px] text-zinc-500 dark:text-zinc-500 uppercase tracking-wider">Custom</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="px-6 pb-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    {/* Search */}
                    <div className="relative flex-1 max-w-md">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            placeholder="Search clients or matters..."
                            className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 dark:focus:border-teal-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                        />
                    </div>

                    {/* Filter Toggle */}
                    <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                        <button
                            onClick={() => handleFilterChange('all')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === 'all'
                                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm'
                                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
                                }`}
                        >
                            All Matters
                        </button>
                        <button
                            onClick={() => handleFilterChange('assigned')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${filter === 'assigned'
                                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm'
                                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
                                }`}
                        >
                            My Matters
                        </button>
                    </div>

                    {/* Expand/Collapse All */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={expandAll}
                            className="px-3 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
                        >
                            Expand All
                        </button>
                        <button
                            onClick={collapseAll}
                            className="px-3 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
                        >
                            Collapse All
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="px-6 py-4">
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-700">
                                <th className="py-3 px-4 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                    Client / Matter
                                </th>
                                <th className="py-3 px-4 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider w-48">
                                    Billing Rate
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredClients.length === 0 ? (
                                <tr>
                                    <td colSpan={2} className="py-12 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-800">
                                                <Search size={24} className="text-zinc-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">No results found</p>
                                                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                                                    Try adjusting your search or filter
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredClients.map((client) => (
                                    <ClientRow
                                        key={client.id}
                                        client={client}
                                        isExpanded={expandedClients.has(client.id)}
                                        onToggleExpand={() => handleToggleExpand(client.id)}
                                        onEditClientRate={() => openClientRateEdit(client)}
                                        onEditMatterRate={(matterId) => {
                                            const found = findMatter(matterId)
                                            if (found) {
                                                openMatterRateEdit(found.matter, found.clientName)
                                            }
                                        }}
                                        filterAssignedOnly={filter === 'assigned'}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Legend */}
                <div className="mt-4 flex items-center gap-6 text-xs text-zinc-400 dark:text-zinc-500">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                            Synced
                        </span>
                        <span>Rate matches PMS (Clio)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-medium rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
                            Custom
                        </span>
                        <span>Custom rate set in Lawgbook</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
