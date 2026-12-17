/** @import {Digg, Digs, LookupKey, PickedValues} from "./lookup-types.js" */

/**
 * @param {any} target - Object to traverse.
 * @param {readonly any[]} keys - Path segments to resolve.
 * @param {{callFunctions?: boolean, throwError?: boolean}} options - Lookup behavior flags.
 * @returns {any} The resolved value, or undefined when missing unless throwing.
 */
function digger(target, keys, {callFunctions, throwError}) {
  let digged = target
  const currentPath = []

  for (const key of keys) {
    currentPath.push(key)

    if (!(key in digged)) {
      if (throwError) {
        const availableKeys = digged && typeof digged === "object" ? Object.keys(digged) : []
        const availableText = availableKeys.length
          ? ` Available keys: ${availableKeys.join(", ")}.`
          : " Available keys: none."

        throw new Error(`Path didn't exist: ${currentPath.join(".")}.${availableText}`)
      } else {
        return undefined
      }
    } else {
      digged = digged[key]
    }

    if (typeof digged === "function" && callFunctions) {
      digged = digged()
    }
  }

  return digged
}

/**
 * @param {any} target - Object to traverse.
 * @param  {...any} keys - Path segments to resolve.
 * @returns {any} The resolved value, or undefined when missing.
 */
function dig(target, ...keys) {
  return digger(target, keys, {throwError: false})
}

/**
 * Read a literal path, preserving its declared leaf type.
 * @type {Digg}
 */
const digg = (target, ...keys) => {
  return digger(target, keys, {throwError: true})
}

/**
 * Pick required top-level properties and preserve their declared types.
 * @type {Digs}
 */
const digs = (target, ...keys) => {
  const source = /** @type {Record<LookupKey, unknown>} */ (target)
  /** @type {Record<LookupKey, unknown>} */
  const result = {}

  for (const key of keys) {
    if (!(key in source)) throw new Error(`Target didn't contain expected key: ${String(key)}`)
    result[key] = source[key]
  }

  return /** @type {PickedValues<typeof target, typeof keys>} */ (result)
}

export {dig, digg, digger, digs}
