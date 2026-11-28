// โหลดข้อมูลอุปกรณ์จาก public/data.json
// CP3: เปิด DevTools แท็บ Network แล้วหา request ของไฟล์นี้
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent = `มีอุปกรณ์ ${items.length} รายการ`

// CP5: ให้ AI เขียนโค้ดต่อจากบรรทัดนี้
// แสดงอุปกรณ์แต่ละชิ้นใน <ul id="equipment-list"> พร้อมคำว่า "ว่าง" หรือ "ถูกยืม"
const equipmentList = document.querySelector('#equipment-list')

for (const item of items) {
  const li = document.createElement('li')

  const nameSpan = document.createElement('span')
  nameSpan.className = 'item-name'
  nameSpan.textContent = item.name

  const statusSpan = document.createElement('span')
  statusSpan.className = `status-badge ${item.available ? 'available' : 'borrowed'}`
  statusSpan.textContent = item.available ? 'ว่าง' : 'ถูกยืม'

  li.append(nameSpan, statusSpan)
  equipmentList.appendChild(li)
}
