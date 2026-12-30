from pathlib import Path
import json, sys, re
root=Path(__file__).resolve().parent.parent
for f in sys.argv[1:]:
    raw=Path(f).read_text()
    for chunk in re.split(r"(?m)^@@",raw)[1:]:
        info,body=chunk.split("\n",1)
        slug,title,description,category,feature,image,keyword=info.split("|")
        data={"title":title,"description":description,"category":category,"date":"2026-12-30","feature":feature,"image":image,"keywords":[keyword]}
        frontmatter="---\n"+"\n".join(f"{k}: {json.dumps(v,ensure_ascii=False)}" for k,v in data.items())+"\n---\n\n"
        target=root/"content"/"blog"/(slug+".mdx")
        target.write_text(frontmatter+body.strip()+"\n")
