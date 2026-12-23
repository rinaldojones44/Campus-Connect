import Student from "../Models/Student.js"
import Professor from "../Models/Professor.js"

export const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

export const hasActiveMemberRecord = async (registerNumber) => {
    if (typeof registerNumber !== "string" || !registerNumber.trim()) {
        return false
    }

    const pattern = new RegExp(`^\\s*${escapeRegex(registerNumber.trim())}\\s*$`, "i")

    const [studentMatch, professorMatch] = await Promise.all([
        Student.exists({ registerNumber: pattern, status: "Active" }),
        Professor.exists({ registerNumber: pattern, status: "Active" })
    ])

    return Boolean(studentMatch || professorMatch)
}
