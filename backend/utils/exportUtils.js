const { Parser } = require("json2csv")
const PDFDocument = require("pdfkit")

// Export data to CSV
const exportToCsv = async (data, type) => {
  try {
    // Define fields based on export type
    let fields = []

    if (type === "inventory") {
      fields = [
        { label: "ID", value: "id" },
        { label: "Name", value: "name" },
        { label: "Category", value: "category" },
        { label: "Quantity", value: "quantity" },
        { label: "Price", value: "price" },
        { label: "Status", value: "status" },
        { label: "Last Updated", value: "lastUpdated" },
      ]
    } else if (type === "transactions") {
      fields = [
        { label: "ID", value: "id" },
        { label: "Item", value: "itemName" },
        { label: "Type", value: "type" },
        { label: "Quantity", value: "quantity" },
        { label: "Date", value: "date" },
        { label: "Actor", value: "actor" },
        { label: "Status", value: "status" },
        { label: "Notes", value: "notes" },
      ]
    }

    // Create parser
    const json2csvParser = new Parser({ fields })

    // Convert to CSV
    const csv = json2csvParser.parse(data)

    return csv
  } catch (error) {
    console.error("Error exporting to CSV:", error)
    throw error
  }
}

// Export data to PDF
const exportToPdf = async (data, title) => {
  return new Promise((resolve, reject) => {
    try {
      // Create PDF document
      const doc = new PDFDocument()
      const buffers = []

      // Collect PDF data chunks
      doc.on("data", buffers.push.bind(buffers))
      doc.on("end", () => {
        const pdfData = Buffer.concat(buffers)
        resolve(pdfData)
      })

      // Add title
      doc.fontSize(16).text(title, { align: "center" })
      doc.moveDown()

      // Add current date
      doc.fontSize(10).text(`Generated on: ${new Date().toLocaleDateString()}`, { align: "right" })
      doc.moveDown()

      // Add table headers
      doc.fontSize(12).text("ID", 50, 120)
      doc.text("Name", 150, 120)
      doc.text("Category", 300, 120)
      doc.text("Quantity", 400, 120)
      doc.text("Price", 470, 120)
      doc.text("Status", 520, 120)

      // Draw header line
      doc.moveTo(50, 140).lineTo(570, 140).stroke()

      // Add data rows
      let y = 160
      data.forEach((item, index) => {
        // Check if we need a new page
        if (y > 700) {
          doc.addPage()
          y = 60

          // Add headers on new page
          doc.fontSize(12).text("ID", 50, y)
          doc.text("Name", 150, y)
          doc.text("Category", 300, y)
          doc.text("Quantity", 400, y)
          doc.text("Price", 470, y)
          doc.text("Status", 520, y)

          // Draw header line
          doc
            .moveTo(50, y + 20)
            .lineTo(570, y + 20)
            .stroke()

          y = 100
        }

        // Add row data
        doc.fontSize(10).text(item.id.substring(0, 8) + "...", 50, y)
        doc.text(item.name.substring(0, 20), 150, y)
        doc.text(item.category, 300, y)
        doc.text(item.quantity.toString(), 400, y)
        doc.text(`$${item.price.toFixed(2)}`, 470, y)
        doc.text(item.status, 520, y)

        // Add row separator
        if (index < data.length - 1) {
          doc
            .moveTo(50, y + 15)
            .lineTo(570, y + 15)
            .stroke()
        }

        y += 30
      })

      // Finalize PDF
      doc.end()
    } catch (error) {
      console.error("Error exporting to PDF:", error)
      reject(error)
    }
  })
}

module.exports = {
  exportToCsv,
  exportToPdf,
}
