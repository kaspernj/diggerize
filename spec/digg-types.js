// @ts-check

import {digg, digs} from "../src/index.js"

const entry = {count: 1, title: "Test"}
const title = digg(entry, "title")
const count = digg(entry, "count")

title.toUpperCase()
count.toFixed()

// @ts-expect-error The selected property is a string.
title.toFixed()
// @ts-expect-error The selected property is a number.
count.toUpperCase()

const row = {profile: {name: "Ada"}, entries: [{count: 2}], title: "Test"}
const name = digg(row, "profile", "name")
const nestedCount = digg(row, "entries", 0, "count")
const picked = digs(row, "profile", "title")

name.toUpperCase()
nestedCount.toFixed()
picked.profile.name.toUpperCase()
picked.title.toUpperCase()

// @ts-expect-error A nested name is a string.
name.toFixed()
// @ts-expect-error A count selected through an array index is a number.
nestedCount.toUpperCase()
// @ts-expect-error digs does not return keys that weren't selected.
picked.entries

/** @type {unknown} */
const payload = row
/** @type {string[]} */
const path = ["profile", "name"]
const typedPayload = digg(payload, "profile")
const dynamicName = digg(row, ...path)
const unchecked = digs(payload, "title")

// @ts-expect-error A path doesn't validate an unknown payload.
typedPayload.name
// @ts-expect-error An untyped path doesn't prove its result.
dynamicName.toUpperCase()
// @ts-expect-error A key's presence doesn't validate its value.
unchecked.title.toUpperCase()

/** @type {{maybe?: {name: string}, leaf: string | undefined}} */
const optional = {maybe: {name: "Ada"}, leaf: undefined}

digg(optional, "maybe", "name").toUpperCase()
// @ts-expect-error An existing key can still have an undefined value.
digg(optional, "leaf").toUpperCase()
// @ts-expect-error An existing key can still have an undefined value.
digs(optional, "leaf").leaf.toUpperCase()

class TableSettings {
  settings = {columns: [{name: "Name"}]}

  columnName() {
    /** @type {TableSettings} */
    const table = this
    const {settings} = digs(table, "settings")

    return digg(settings, "columns", 0, "name").toUpperCase()
  }
}

new TableSettings().columnName()
