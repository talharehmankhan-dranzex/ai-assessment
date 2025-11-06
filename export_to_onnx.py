from ultralytics import YOLO
import onnxruntime as ort
import numpy as np
import cv2
import os

# Load YOLOv11 PyTorch model
model = YOLO("yolo11n.pt")

# Export model to ONNX format
onnx_path = "yolo11n.onnx"
model.export(format="onnx", opset=12, simplify=True)
print(f"✅ Model exported to {onnx_path}")

# --- Optional ONNX inference test ---

# Load ONNX model
session = ort.InferenceSession(onnx_path)

# Prepare a test image
img_path = "images/image (34).png"
img = cv2.imread(img_path)
img_resized = cv2.resize(img, (640, 640))
img_input = img_resized[:, :, ::-1].transpose(2, 0, 1)  # BGR → RGB, HWC → CHW
img_input = np.expand_dims(img_input, 0).astype(np.float32) / 255.0

# Run ONNX inference
input_name = session.get_inputs()[0].name
outputs = session.run(None, {input_name: img_input})

print("✅ ONNX inference complete!")
print(f"Output keys: {[o.name for o in session.get_outputs()]}")
