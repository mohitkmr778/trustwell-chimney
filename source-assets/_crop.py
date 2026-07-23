from PIL import Image

main = Image.open("main_banner.jpeg")
svc = Image.open("Service_banner.jpeg")

# main_banner.jpeg is 1396x1056 - crop out the two product photos, no text
main.crop((60, 520, 730, 810)).save("crop_hob.jpg", quality=92)
main.crop((715, 505, 1360, 815)).save("crop_hood.jpg", quality=92)

# Service_banner.jpeg is 1236x1600 - top lifestyle photo + circular inset photo
svc.crop((0, 0, 1236, 420)).save("crop_kitchen.jpg", quality=92)
svc.crop((730, 680, 1236, 1186)).save("crop_installed.jpg", quality=92)
