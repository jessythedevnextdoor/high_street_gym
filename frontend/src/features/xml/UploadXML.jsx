import { useRef, useEffect, useState } from "react";
import { FooterMenu } from "../../common/FooterMenu";
import { Navbar } from "../../common/NavBar";
import { API_URL } from "../../api/api";
import { useAuthentication } from "../authentication.jsx";
import XMLReferenceList from "./XMLReferenceList.jsx";


// POST XMl file in a standardised way, using fetch, without having to refresh the page
export default function UploadXML({ onUploadSuccess, uploadUrl, disabled = false }) {

    const [statusMessage, setStatusMessage] = useState("")
    // state to handle selected upload type
    const [uploadType, setUploadType] = useState("")
    const [user, login, logout] = useAuthentication();


    // useRef is the react way of getting an element reference like below:
    // const uploadInput = document.getElementById("file-input")
    const uploadInputRef = useRef(null)

    function uploadFile(e) {
        e.preventDefault()

        // Files is an array as the user could select multiple files
        // Upload the first selected file in this case
        const file = uploadInputRef.current.files[0]
        // Hand;e status message to convey that file and import type is required
        if (!file || !uploadType) {
            setStatusMessage("Please select a file and type of import");
        }

        //  Fetch expects multipart form data to be provided inside a FormData object
        const formData = new FormData()
        formData.append("xml-file", file)

        // Update the 'uploadUrl' based on the selected import type
         uploadUrl = uploadType === "Classes" ? '/classes/upload-xml/' : '/users/upload-xml'

        fetch(API_URL + uploadUrl,
            {
                method: "POST",
                headers: {
                  'X-AUTH-KEY': user.authentication_key,
                },
                body: formData,
            })
            .then(res => res.json())
            .then(APIResponse => {
                setStatusMessage(APIResponse.message)
                // clear the selected file
                uploadInputRef.current.value = null
                // notify successful upload
                if (typeof onUploadSuccess === "function") {
                    onUploadSuccess()
                }
            }).catch(error => {
                setStatusMessage("Upload failed: " + error)
            })
    }

    return <>
        <Navbar />
        <main className="">
            <section className="flex flex-col items-center justify-center m-2">
                <h1 className="text-3xl text-center p-4">Upload XML Files</h1>
               
                    <article className="card flex flex-col gap-2 mt-2 bg-slate-700 w-86 sm:w-96 p-2">
                        <h2 className="text-center p-4 text-white font-bold text-2xl">Members or Classes Upload</h2>
                        <form className="flex flex-col gap-2 items-center justify-center" onSubmit={uploadFile}>
                        <select className="select select-bordered w-full max-w-xs text-xl m-2" onChange={(e) => setUploadType(e.target.value) }
                            value={uploadType}>
                            <option className="text-sm" disabled value>Select Import Type</option>
                            <option className="text-sm">Members</option>
                            <option className="text-sm">Classes</option>
                        </select>
                        <input ref={uploadInputRef} type="file" className="text-white text-lg" disabled={disabled} />
                        <div className="flex flex-col items-center w-full max-w-xs">
                        <button className="btn bg-white text-slate-700 rounded border-none font-bold text-lg my-2 self-center" disabled={disabled}>Upload</button>
                            <span className="label-text-alt text-white text-lg p-4 text-center">{statusMessage}</span>
                        </div>
                    </form>
                    </article>
                
            </section>
            
              <XMLReferenceList />
            
        </main>
        <FooterMenu />
    </>
}