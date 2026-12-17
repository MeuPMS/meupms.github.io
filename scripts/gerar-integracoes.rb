# Gera as páginas de cada integração a partir de _data/integracoes.yml.
# Uso: ruby scripts/gerar-integracoes.rb
require "yaml"
root = File.expand_path("..", __dir__)
d = YAML.load_file(File.join(root, "_data/integracoes.yml"))
def q(s) = '"' + s.to_s.gsub('"', '\"') + '"'
d["itens"].each do |i|
  { "pt" => ["integracoes", "/integracoes/", "/en/integrations/"], "en" => ["en/integrations", "/en/integrations/", "/integracoes/"] }.each do |l, (dir, base, alt)|
    c = i[l]
    fm = ["---", "layout: integracao", "slug: #{i['slug']}",
          "title: #{q(l == "pt" ? "Integração #{i['name']}" : "#{i['name']} integration")}",
          "description: #{q(c['summary'])}",
          "permalink: #{base}#{i['slug']}/", "alt_url: #{alt}#{i['slug']}/", "---", ""]
    File.write(File.join(root, dir, "#{i['slug']}.md"), fm.join("\n"))
  end
end
puts "#{d['itens'].size} integrações x 2 idiomas"
