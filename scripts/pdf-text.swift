// Texte d'un PDF, page par page, au format JSON. Lecture seule.
import Foundation
import PDFKit

guard CommandLine.arguments.count == 2, let pdf = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1])) else {
  FileHandle.standardError.write(Data("PDF illisible\n".utf8))
  exit(1)
}
let pages = (0..<pdf.pageCount).map { pdf.page(at: $0)?.string ?? "" }
FileHandle.standardOutput.write(try! JSONSerialization.data(withJSONObject: pages))
