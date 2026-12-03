import { useState, useEffect } from "react"
import Filters from "../Filters/Filters"
import Table from "../Table/Table"
import { getMembers } from "../../api/getMembers"
import { type Member, type MemberRow, type RoleFilter, type SemesterFilter, CURRENT_PERIOD } from "../../types/types"

export default function DataArea() {
  const [members, setMembers] = useState<Member[]>([])
  const [role, setRole] = useState<RoleFilter>("All roles")
  const [semester, setSemester] = useState<SemesterFilter>(CURRENT_PERIOD)
  const [search, setSearch] = useState("")

  useEffect(() => {
    getMembers().then(setMembers)
  }, [])

  const query = search.trim().toLowerCase()
  const isSearching = query !== ""

  const allRows: MemberRow[] = members.flatMap((member) => member.roles.map((r) => ({ member, role: r })))

  const rows = isSearching
    ? allRows.filter(
        ({ member, role: entry }) =>
          member.full_name.toLowerCase().includes(query) ||
          member.phone_number.toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query) ||
          entry.role.toLowerCase().includes(query) ||
          entry.period.toLowerCase().includes(query) ||
          (query === "!tl" && entry.is_team_leader)
      )
    : allRows.filter(
        ({ role: entry }) => (role === "All roles" || entry.role === role) && (semester === "All semesters" || entry.period === semester)
      )

  return (
    <section className="p-3">
      <Filters
        role={role}
        onRoleChange={setRole}
        semester={semester}
        onSemesterChange={setSemester}
        search={search}
        onSearchChange={(value) => setSearch(value.trimStart())}
      />
      <Table rows={rows} />
    </section>
  )
}
