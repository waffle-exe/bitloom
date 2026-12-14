import React from "react";
import {ArrowRight} from "lucide-react";

export const install = "python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install 'bitloom-cli[studio]==0.11.0rc2'";
const repo="bartowski/SmolLM2-360M-Instruct-GGUF";
const rev="7be6f65f1db715fe5dc5a4634c0d459b4eed42ec";
const setup=["Install from PyPI","Use Python 3.10 or newer. Run this in a new folder in Terminal on macOS or Linux. The studio extra includes the GGUF reader for all three interfaces. Open Ollama locally before generating text. Planning and downloading work without starting Ollama.",install];
const pages={
python:["Python · PyPI","Use Bitloom in Python","Choose an export, verify the bytes and generate an answer from a Python script. The example follows one pinned model through two precisions.",[
setup,
["Plan a download","Save the Python snippets on this page in order in one script. Run this first section alone to inspect the listing. It fetches metadata only. Review the source, model terms and selection digest before you continue.",`from bitloom_cli import Bitloom

repo = "${repo}"
rev = "${rev}"
options = dict(revision=rev, quant="Q4_K_M", max_download="280MB")
plan = Bitloom.plan(repo, **options)
print(plan["variant"]["file"], plan["source_bytes"])
print(plan["variant"]["pin"])`,"python"],
["Load and generate","The first load downloads 270,590,880 bytes if the cache is empty. The selection pin binds this load to the plan. The model runs through your local Ollama server.",`model = Bitloom.load(
    repo, **options,
    selection_sha256=plan["variant"]["pin"]
)
print(model.path, model.sha256, model.downloaded_bytes)
print(model.generate("What is the capital of France?"))`,"python"],
["Reuse Q4 for Q5","Keep the first file. Bitloom copies compatible tensor ranges, downloads the gaps and checks the entire Q5 file against its published digest. The upgraded file needs its own disk space. To use only Q5, download it directly.",`higher = Bitloom.load(
    repo, revision=rev, quant="Q5_K_M",
    max_download="300MB", reuse=model
)
print(higher.downloaded_bytes, higher.sha256)`,"python"],
["Reopen offline","Save the path and digest from the first load. Opening the verified file avoids Hub discovery. Ollama still needs to be installed and running for local chat.",`offline = Bitloom.open(model.path, sha256=model.sha256)
print(offline.ask("Explain diffraction in two sentences."))`,"python"],
["Selection options","Omit quant for automatic ranking. min_bits sets a nominal floor. max_ram and max_disk are planning limits. Without a RAM limit, automatic selection uses 70% of detected physical RAM when available. These estimates cannot guarantee inference will fit or predict accuracy.",`choice = Bitloom.plan(
    repo, revision=rev, max_download="350MB",
    min_bits=4, max_ram="2GB", max_disk="1GB"
)
print(choice["label"], choice["disk_estimate"])`,"python"],
["Low-level codec","For a synthetic test of the earlier 3, 4 and 8 bit research codec, run the demo. This exercises generated weights without downloading an LLM.","bitloom demo"]
]],
cli:["CLI","Work from the terminal","Run these commands in the same shell. Preview a selection before spending bandwidth, then load a model and check what the cache saved.",[
setup,
["List and plan","Use a public GGUF repository. The automatic planner ranks known precision labels under the cold download budget. A repository containing only safetensors needs a compatible export first.",`REPO=${repo}
REV=${rev}
bitloom variants "$REPO"
bitloom direct "$REPO" --revision "$REV" --max-download 280MB --plan`],
["Download and chat","This selects a specific Q4 export and asks Ollama one question. Omit --prompt to install without starting inference.",`bitloom direct "$REPO" --revision "$REV" --quant Q4_K_M \\
  --max-download 280MB --prompt "Explain gravity in one sentence."`],
["Check the cache","Rerun the same selection with a zero weight budget. A verified hit reports downloaded_bytes of zero. Metadata still requires a connection.",`bitloom direct "$REPO" --revision "$REV" --quant Q4_K_M --max-download 0`],
["Upgrade with reuse","Set OLD to the Q4 path printed above. Both files must be single-file exports from the same repository revision in the same direct cache. A mismatch discards the reconstruction. Retrying without reuse incurs a fresh transfer.",`OLD="$HOME/.cache/bitloom/studio/direct/2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2.gguf"
bitloom direct "$REPO" --revision "$REV" --quant Q5_K_M \\
  --reuse "$OLD" --max-download 300MB`],
["Plan a split model","Keep --plan here. This inspects a three-file model totaling 100.59 GB. Extra space is needed for assembly and Ollama may create another copy. Only header and range reads were tested at this scale.",`bitloom direct bartowski/Mistral-Large-Instruct-2407-GGUF \\
  --revision 948e70cf583002c3b3218d88be46fcb960b7d661 \\
  --quant Q6_K --max-download 101GB --max-ram 160GB \\
  --max-disk 205GB --plan`],
["Flags and help","Choose --file when multiple names match. Use --cache-dir for a different cache and --selection-sha256 for the plan pin. An explicit file or quantization overrides automatic ranking. The separate plan and pull commands expect a prepared catalog.","bitloom direct --help\nbitloom studio --help\nbitloom prepare --help"]
]],
studio:["Studio","Chat in Bitloom Studio","Start Ollama and keep the terminal running while the local browser interface is open. Press Ctrl+C in the terminal to stop Studio.",[
setup,
["Launch Studio","Check the local Ollama service, then open Studio. If the browser does not open automatically, follow the loopback URL printed in Terminal.","ollama list\nbitloom studio"],
["Find an export","Open Download directly from Hugging Face. Paste this repository name and click List files. Choose SmolLM2-360M-Instruct-Q4_K_M.gguf. Enter 0.28 in Download limit in GB.",repo,"Repository"],
["First download","Leave “Try reusing the last direct file” unchecked. Click Download and open, then confirm. Inspect file layout is optional. Its preview estimates belong to the prepared registry workflow. You can skip Model owner setup."],
["Send a message","Wait for Ready to chat. Enter the example below and click Send. Studio keeps the conversation for the current session. Clear chat keeps the downloaded file.","What is the capital of France? Reply with one word.","Prompt"],
["Try the Q5 upgrade","In the same session, switch to Q5_K_M, set 0.30 GB and now enable reuse. Click Download and open. In our pinned SmolLM2 trial, the upgrade fetched 207.86 MB of a 289.94 MB target. Different revisions can change the result."],
["Use a prepared link","Paste a trusted registry link in the registry panel. Check the size, install the preview and chat. To refine, select Exact and check the size again. Forget saved links clears the recent list while retaining cached models."]
]],
private:["Private models","Prepare your own model","Start from a compatible GGUF you own or have permission to distribute. Bitloom packages existing weights for staged delivery. Training and access control are separate steps.",[
setup,
["Open a local file","Replace the example path with your own file. Inspect its layout, then import it in Studio. Choose Prepare a progressive copy and Build private registry for the guided workflow.",'MODEL="$HOME/Models/my-model.gguf"\nbitloom-studio --file "$MODEL"'],
["Pack from the CLI","Alternatively, run this in Terminal with MODEL set above. The owner reads the whole file once. Standard mode splits eligible Q6_K and Q8_0 tensors. Experimental compact mode also splits Q4_K and can reduce accuracy.",'REGISTRY="$HOME/bitloom-private"\nbitloom-gguf inspect "$MODEL"\nPIN="$(bitloom-gguf pack "$MODEL" "$REGISTRY")" &&\n  bitloom-gguf serve "$REGISTRY" "$PIN"'],
["Connect a receiver","Leave the server running and paste its printed link into Studio on the same machine. Use Connect and check size, then Install preview. Exact refinement uses the preview cache and restores the original quantized file. A preview can occupy the full file size on disk."],
["Share with a team","A loopback address works on one machine. For teammates, provide a restricted mounted folder or your own private HTTPS origin with HTTP Range support. Preserve the filenames and share the pin through a trusted channel. Keep the original outside the served directory. A digest checks integrity and grants no access protection. Never include passwords or tokens in a link."],
["Prepare a public export","For a catalog of authorized public models, this separate example downloads a complete 386,405,280-byte Q8 export on the owner machine. The index command prints the local catalog link.",`REPO=${repo}
REG="$HOME/bitloom-catalog"
bitloom prepare "$REPO" --registry "$REG" --quant Q8_0 \\
  --revision ${rev} --max-source-bytes 386405280
export BITLOOM_CATALOG="$(bitloom-hub index "$REG")"
bitloom plan "$REPO" --catalog "$BITLOOM_CATALOG"`],
["Receive in Python","In the shell where you exported the catalog, run this Python example. These budgets apply only to the example above. Use a mounted or hosted catalog link on another machine.",`import os
from bitloom_cli import Client

client = Client(os.environ["BITLOOM_CATALOG"])
repo = "${repo}"
print(client.plan(repo))
preview = client.pull(repo, max_bytes=300_000_000)
print(preview.ask("What is the capital of France?"))
exact = client.pull(repo, exact=True, max_bytes=95_000_000)
print(exact.downloaded_bytes, exact.sha256)`,"python"]
]],
help:["Troubleshooting","Fix a failed load","Start with the message in Studio or Terminal. Keep the verified model cache while you diagnose the problem.",[
["Load a direct model first","Uncheck Try reusing the last direct file and open the first model. Inspecting a file does not load it. Reopen the cached Q4 in this session before you upgrade."],
["Ollama is unreachable","Open Ollama locally. Check that the service responds on its default port. If the CLI is missing, install Ollama and reopen Terminal.","ollama list\ncurl http://127.0.0.1:11434/api/version"],
["Cannot import Bitloom","Activate the environment you installed into. Install the pinned release with the studio extra. Avoid naming your own script bitloom_cli.py.",`python -m pip install 'bitloom-cli[studio]==0.11.0rc2'
python -c "from bitloom_cli import Bitloom; print(Bitloom)"`],
["No matching variant","Use a public GGUF repository with a complete file or numbered shard set. Check the file name and budget. If the server ignores byte ranges the receiver stops to prevent an unexpected full transfer."],
["Interrupted download","Repeat the same pinned selection with the same cache directory. A contiguous partial prefix can be reused. The direct budget excludes metadata, protocol overhead and earlier failed attempts."],
["Checksum mismatch","Stop before inference. Verify the publisher and revision. Quarantine a damaged cached file. A failed speculative upgrade discards the reconstructed target. Only retry without reuse if you accept the extra download."],
["Out of memory","Close other models, reduce context or choose a smaller export. Allow space for all shards, the merged GGUF and any Ollama copy. Lower transfer bytes do not imply the same reduction in RAM."]
]]};
const key=location.pathname.split('/')[2]?.replace('index.html','')||'python';
export function Manual({Shell}){
 const [label,title,intro,steps]=pages[key]||pages.python;
 return <><nav className="docswitch" aria-label="Documentation">{Object.entries(pages).map(([k,[name]])=><a key={k} aria-current={k===key?"page":undefined} href={'/docs/'+(k==='python'?'':k+'/')}>{name}</a>)}</nav>
 <section className="manual-page"><div className="docmeta">BITLOOM　/　0.11.0rc2</div><h2>{title}</h2><p>{intro}</p>
 <div className="guide"><aside className="toc">{steps.map(([name],i)=><a key={name} href={'#step'+i}><span>0{i+1}</span>{name}</a>)}</aside>
 <div className="manual">{steps.map(([name,text,code,type],i)=><article id={'step'+i} key={name}><h3>{name}</h3><p>{text}</p>{code&&<Shell code={code} python={type==='python'} language={type==='python'?null:type}/>}</article>)}
 <a href="https://github.com/dingra11/bitloom/tree/v0.11.0rc2">Explore the release source <ArrowRight/></a></div></div></section></>
}
