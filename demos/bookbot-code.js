// The Python code of BookBot, unchanged, from
// https://github.com/shashank1615/workspace/tree/main/bookbot

const bookbotCode = {
"main.py": `import sys
from stats import count_words, word_rep, sort_char
def get_book_text(path):
    with open(path) as f:
        file_contents = f.read()
    return file_contents


def main():
    if len(sys.argv) != 2:
        print("Usage: python3 main.py <path_to_book>")
        sys.exit(1)
    path = sys.argv[1]
    print("============ BOOKBOT ============")
    print("Analyzing book found the given book...")
    text = get_book_text(path)
    print("----------- Word Count ----------")
    print(f"Found {count_words(text)} total words")
    print("--------- Character Count -------")
    char_counts = word_rep(text)
    sorted_chars = sort_char(char_counts)
    
    for item in sorted_chars:
        char = item["char"]
        num = item["num"]
        if char.isalpha():
            print(f"{char}: {num}")
    print("============= END ===============")
    
    

main()
`,

"stats.py": `def count_words(string):
    l_words = string.split()
    num_words = len(l_words)
    return num_words

def sort_on(item):
    return item["num"]

def sort_char(char_dict):
    char_list = []
    for char in char_dict:
        new_dict = {"char": char, "num": char_dict[char]}
        char_list.append(new_dict)
    char_list.sort(reverse=True, key=sort_on)
    return char_list
    

def word_rep(string = ""):
    string_count = {}
    l_string = string.lower()
    for word in l_string:
        if(word in string_count):
            string_count[word] += 1
        else:
            string_count[word] = 1
    return string_count
`,
};
