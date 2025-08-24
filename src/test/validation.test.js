import { describe, it, expect } from "vitest"
import { isValidPhone } from "../utils/validation.js"

describe("isValidPhone", () => {
  it("accepts +254712345678", () => {
    expect(isValidPhone("+254712345678")).toBe(true)
  })
  it("rejects wrong numbers", () => {
    expect(isValidPhone("0712345678")).toBe(false)
    expect(isValidPhone("+255712345678")).toBe(false)
    expect(isValidPhone("+25471234567")).toBe(false)
  })
})
