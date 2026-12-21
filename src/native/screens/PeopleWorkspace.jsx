import { useLayoutEffect, useRef } from 'react'
import Frame from './people/V4pg'
import Table from './people/PeopleTableContent'
import Cards from './people-cards/PeopleCardsContent'
import Attendance from './people-att/PeopleAttendanceContent'
import { PeopleLeavesContent as Leaves, PeopleOrgContent as Org } from './PeopleSharedContent'
import directoryMetadata from '../metadata/people.json'
import cardsMetadata from '../metadata/people-cards.json'
import attendanceMetadata from '../metadata/people-att.json'
import leavesMetadata from '../metadata/people-leave.json'
import orgMetadata from '../metadata/people-org.json'

const documents = [directoryMetadata, cardsMetadata, attendanceMetadata, leavesMetadata, orgMetadata]
export const peopleWorkspaceMetadata = {
  ...directoryMetadata,
  entries: Object.assign({}, ...documents.map((document) => document.entries)),
  fields: documents.flatMap((document) => document.fields || []),
  tables: documents.flatMap((document) => document.tables || []),
}
export const PEOPLE_WORKSPACE_SCREENS = new Set(['people','people-cards','people-att','people-leave','people-org','people-cal'])

export default function PeopleWorkspace({ ui, name, people }) {
  const positions = useRef(new Map())
  const outlet = useRef(null)
  useLayoutEffect(() => {
    const group = ['people', 'people-cards'].includes(name) ? 'directory' : name
    window.scrollTo(0, positions.current.get(group) || 0)
    return () => { positions.current.set(group, window.scrollY) }
  }, [name])
  const Content = { people: Table, 'people-cards': Cards, 'people-att': Attendance, 'people-leave': Leaves, 'people-org': Org }[name]
  const stableUI = { ...ui, peopleWorkspaceContent: () => <div ref={outlet} className="people-workspace-content">{Content ? <Content ui={ui} people={people} /> : ui.peopleCalendar()}</div> }
  return <div className="wrap" id="view"><Frame ui={stableUI} />{ui.peopleDeleteDialog ? ui.peopleDeleteDialog() : null}</div>
}
