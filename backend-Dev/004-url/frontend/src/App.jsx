import { useState,useEffect } from 'react'
import axios from "axios";
import "./App.css"

const dummy = [
	{
		_id: "1",
		orignalUrl:
			"https://i.pinimg.com/736x/46/51/33/4651331db54fd4768bf6be80acab9bd1.jpg",
		shortCode: "tEBx73",
    clicks:3,
	},
	{
		_id: "2",
		orignalUrl:
			"https://i.pinimg.com/736x/4b/28/5f/4b285fbeacd1f626c47314f9e6a2ed22.jpg",
		shortCode: "HoBx73",
    clicks:0,
	},
	{
		_id: "3",
		orignalUrl:
			"https://i.pinimg.com/736x/f6/0e/0a/f60e0a36e178e4eef2c3737d10d869c3.jpg",
		shortCode: "HhBx73",
    clicks:4,
	},
];

function App() {

  const [url, setUrl] = useState(dummy);
  const [input, setInput] = useState("")
  const [currentUrl, setCurrentUrl] = useState(null)

  async function fecthUrl() {
		const response = await axios.get("http://localhost:5173/api/url");

		const responseData = response.data;
		setUrl(responseData.data.urls);
 }

  async function createShortUrl() {
    const response = await axios.post("http://localhost:5173/api/url", {
      url: input
    })

    setCurrentUrl({
      orignalUrl: response.data.data.orignalUrl,
      shortCode:response.data.data.shortCode
    })
    setInput("")
    fecthUrl()
 }
  
  async function deleteUrl(id) {
    await axios.delete(`http://localhost:5173/api/url/${id}`)
    fecthUrl()
  }
  

    useEffect(() => {
			fecthUrl();
		}, []);

  return (
		<main className="p-10 flex flex-col gap-2">
			<div className="w-full max-w-4xl p-2 flex gap-2">
				<input
					type="text"
					value={input}
					onChange={(e) => {
						setInput(e.target.value);
					}}
					className="border rounded w-full outline-0 p-1"
				/>
				<button
					className="cursor-pointer rounded p-2 bg-orange-500 text-white"
					onClick={createShortUrl}
				>
					Shorten{" "}
				</button>
			</div>
			<div className="w-full max-w-4xl p-2"></div>
			<div className="w-full max-w-4xl p-2 flex flex-col gap-2">
				{url.map((url) => {
					return (
						<div
							key={url._id}
							className="border border-neutral-200 p-2 flex gap-8 justify-evenly"
						>
							<a
								href={`http://localhost:3000/${url.shortCode}`}
								target="_blank"
							>
								{url.shortCode}
							</a>
							<p className="truncate">{url.orignalUrl}</p>
							<p>{url.clicks}</p>

							<div className="flex gap-2">
								<button className="p-2 rounded bg-green-500 text-white cursor-pointer">
									COPY
								</button>

                <button
                  onClick={() => deleteUrl(url._id)}
                  className="p-2 rounded bg-red-500 text-white cursor-pointer">
									DELETE
								</button>
							</div>
						</div>
					);
				})}
			</div>
		</main>
	);
}

export default App