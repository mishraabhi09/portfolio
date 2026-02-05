#!/usr/bin/env python3
"""
Backend Test Suite for Abhinav's Portfolio Website
Testing resume download functionality
"""

import requests
import os
from pathlib import Path
import tempfile

# Get backend URL from environment
BACKEND_URL = "https://talent-display-304.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

def test_resume_download():
    """Test the resume download endpoint"""
    print("=" * 60)
    print("TESTING RESUME DOWNLOAD FUNCTIONALITY")
    print("=" * 60)
    
    # Test 1: Basic endpoint availability
    print("\n1. Testing GET /api/download-resume endpoint availability...")
    try:
        response = requests.get(f"{API_BASE_URL}/download-resume", timeout=30)
        print(f"   Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"   ❌ FAILED: Expected 200, got {response.status_code}")
            if response.status_code == 404:
                print("   Error: Resume file not found on server")
            return False
        else:
            print("   ✅ PASSED: Endpoint returns 200 status")
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ FAILED: Request failed - {e}")
        return False
    
    # Test 2: Verify Content-Type header
    print("\n2. Testing Content-Type header...")
    content_type = response.headers.get('content-type', '').lower()
    if content_type == 'application/pdf':
        print(f"   ✅ PASSED: Content-Type is {content_type}")
    else:
        print(f"   ❌ FAILED: Expected 'application/pdf', got '{content_type}'")
        return False
    
    # Test 3: Verify Content-Disposition header
    print("\n3. Testing Content-Disposition header...")
    content_disposition = response.headers.get('content-disposition', '')
    expected_filename = "Abhinav_Mishra_Resume.pdf"
    
    if 'attachment' in content_disposition and expected_filename in content_disposition:
        print(f"   ✅ PASSED: Content-Disposition header correct: {content_disposition}")
    else:
        print(f"   ❌ FAILED: Content-Disposition header incorrect: {content_disposition}")
        print(f"   Expected: attachment with filename {expected_filename}")
        return False
    
    # Test 4: Verify file size
    print("\n4. Testing file size...")
    content_length = response.headers.get('content-length')
    actual_size = len(response.content)
    expected_size = 67848  # Based on the actual file size
    
    print(f"   Content-Length header: {content_length}")
    print(f"   Actual content size: {actual_size} bytes")
    print(f"   Expected size: {expected_size} bytes")
    
    if actual_size == expected_size:
        print("   ✅ PASSED: File size matches expected size")
    else:
        print(f"   ❌ FAILED: File size mismatch")
        return False
    
    # Test 5: Verify PDF file integrity
    print("\n5. Testing PDF file integrity...")
    pdf_content = response.content
    
    # Check PDF magic number (PDF files start with %PDF)
    if pdf_content.startswith(b'%PDF'):
        print("   ✅ PASSED: File starts with PDF magic number")
    else:
        print("   ❌ FAILED: File does not start with PDF magic number")
        return False
    
    # Test 6: Test file download capability
    print("\n6. Testing actual file download...")
    try:
        with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as temp_file:
            temp_file.write(pdf_content)
            temp_file_path = temp_file.name
        
        # Verify the downloaded file exists and has correct size
        if os.path.exists(temp_file_path):
            downloaded_size = os.path.getsize(temp_file_path)
            if downloaded_size == expected_size:
                print(f"   ✅ PASSED: File downloaded successfully ({downloaded_size} bytes)")
                os.unlink(temp_file_path)  # Clean up
            else:
                print(f"   ❌ FAILED: Downloaded file size mismatch ({downloaded_size} vs {expected_size})")
                os.unlink(temp_file_path)  # Clean up
                return False
        else:
            print("   ❌ FAILED: Could not create downloaded file")
            return False
            
    except Exception as e:
        print(f"   ❌ FAILED: Download test failed - {e}")
        return False
    
    print("\n" + "=" * 60)
    print("✅ ALL RESUME DOWNLOAD TESTS PASSED!")
    print("=" * 60)
    return True

def test_other_endpoints():
    """Test other backend endpoints for completeness"""
    print("\n" + "=" * 60)
    print("TESTING OTHER BACKEND ENDPOINTS")
    print("=" * 60)
    
    # Test root endpoint
    print("\n1. Testing GET /api/ endpoint...")
    try:
        response = requests.get(f"{API_BASE_URL}/", timeout=30)
        if response.status_code == 200:
            data = response.json()
            if data.get('message') == 'Hello World':
                print("   ✅ PASSED: Root endpoint working")
            else:
                print(f"   ❌ FAILED: Unexpected response: {data}")
        else:
            print(f"   ❌ FAILED: Status code {response.status_code}")
    except Exception as e:
        print(f"   ❌ FAILED: {e}")
    
    # Test status endpoints
    print("\n2. Testing GET /api/status endpoint...")
    try:
        response = requests.get(f"{API_BASE_URL}/status", timeout=30)
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ PASSED: Status endpoint working, returned {len(data)} records")
        else:
            print(f"   ❌ FAILED: Status code {response.status_code}")
    except Exception as e:
        print(f"   ❌ FAILED: {e}")
    
    print("\n3. Testing POST /api/status endpoint...")
    try:
        test_data = {"client_name": "Test Client Portfolio"}
        response = requests.post(f"{API_BASE_URL}/status", json=test_data, timeout=30)
        if response.status_code == 200:
            data = response.json()
            if data.get('client_name') == test_data['client_name']:
                print("   ✅ PASSED: Status creation endpoint working")
            else:
                print(f"   ❌ FAILED: Unexpected response: {data}")
        else:
            print(f"   ❌ FAILED: Status code {response.status_code}")
    except Exception as e:
        print(f"   ❌ FAILED: {e}")

def main():
    """Run all backend tests"""
    print("Starting Backend Tests for Abhinav's Portfolio Website")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"API Base URL: {API_BASE_URL}")
    
    # Test resume download functionality (main focus)
    resume_test_passed = test_resume_download()
    
    # Test other endpoints for completeness
    test_other_endpoints()
    
    print("\n" + "=" * 60)
    print("FINAL TEST SUMMARY")
    print("=" * 60)
    
    if resume_test_passed:
        print("✅ RESUME DOWNLOAD: ALL TESTS PASSED")
        print("   - Endpoint returns 200 status")
        print("   - Content-Type is application/pdf")
        print("   - Content-Disposition header correct")
        print("   - File size matches expected (67KB)")
        print("   - PDF file integrity verified")
        print("   - File download capability confirmed")
    else:
        print("❌ RESUME DOWNLOAD: TESTS FAILED")
        print("   See detailed output above for specific failures")
    
    return resume_test_passed

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)