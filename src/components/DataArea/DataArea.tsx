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

  // Every role entry of every member
  const allRows: MemberRow[] = members.flatMap((member) => member.roles.map((r) => ({ member, role: r })))

  const rows = isSearching
    ? allRows.filter(
        ({ member }) =>
          member.full_name.toLowerCase().includes(query) ||
          member.phone_number.toLocaleLowerCase().includes(query) ||
          member.email.toLocaleLowerCase().includes(search)
      )
    : allRows.filter(
        ({ role: entry }) => (role === "All roles" || entry.role === role) && (semester === "All semesters" || entry.period === semester)
      )

  // One row for every role entry that matches BOTH filters
  /* const rows: MemberRow[] = members.flatMap((member) =>
    member.roles
      .filter((r) => (role === "All roles" || r.role === role) && (semester === "All semesters" || r.period === semester))
      .map((r) => ({ member, role: r }))
  ) */

  return (
    <section className="p-3">
      <Filters
        role={role}
        onRoleChange={setRole}
        semester={semester}
        onSemesterChange={setSemester}
        search={search}
        onSearchChange={setSearch}
      />
      <Table rows={rows} />
    </section>
  )
}
