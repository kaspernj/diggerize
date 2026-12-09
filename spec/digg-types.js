// @ts-check

import {digg} from "../src/index.js"

const entry = {count: 1, title: "Test"}
const title = digg(entry, "title")
const count = digg(entry, "count")

title.toUpperCase()
count.toFixed()

// @ts-expect-error The selected property is a string.
title.toFixed()
// @ts-expect-error The selected property is a number.
count.toUpperCase()
