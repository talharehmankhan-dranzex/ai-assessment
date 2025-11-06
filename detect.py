from ultralytics import YOLO
import os

# Load the YOLOv11 model
model_path = "yolo11n.pt"
if not os.path.exists(model_path):
    raise FileNotFoundError(f"Model not found at {model_path}")

model = YOLO(model_path)

# Folder where your images are located
image_folder = "images"
output_folder = "runs/detect-results"

# Create output folder if missing
os.makedirs(output_folder, exist_ok=True)

# Loop through all image files in the folder
for file in os.listdir(image_folder):
    if file.lower().endswith((".jpg", ".jpeg", ".png")):
        img_path = os.path.join(image_folder, file)
        print(f"🔍 Running inference on: {img_path}")
        results = model.predict(
            img_path, save=True, project=output_folder, name="inference"
        )

print("\n✅ Inference complete! Check 'runs/detect-results/inference' for outputs.")
