import os
from PIL import Image

def convert_png_to_webp(input_path, output_path):
    try:
        with Image.open(input_path) as img:
            img.save(output_path, format="WEBP")
        print(f"Converted {input_path} to {output_path}")
        return True
    except Exception as e:
        print(f"Error converting {input_path}: {str(e)}")
        return False

def convert_and_delete_in_current_directory():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    for filename in os.listdir(current_dir):
        if filename.lower().endswith(".png"):
            input_path = os.path.join(current_dir, filename)
            output_path = os.path.join(current_dir, os.path.splitext(filename)[0] + ".webp")
            
            if convert_png_to_webp(input_path, output_path):
                try:
                    os.remove(input_path)
                    print(f"Deleted original PNG: {input_path}")
                except Exception as e:
                    print(f"Error deleting {input_path}: {str(e)}")

if __name__ == "__main__":
    convert_and_delete_in_current_directory()
    print("Conversion and deletion complete. Check the current directory for WebP files.")