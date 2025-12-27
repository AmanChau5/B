const textElement = document.querySelector(".typed-text");
const phrases = ["Software Engineer.", "Full-Stack Developer.", "Open Source Contributor."];
let phraseIdx = 0;
let charIdx = 0;

function type() {
    if (charIdx < phrases[phraseIdx].length) {
            textElement.textContent += phrases[phraseIdx].charAt(charIdx);
                    charIdx++;
                            setTimeout(type, 100);
                                } else {
                                        setTimeout(erase, 2000);
                                            }
                                            }

                                            function erase() {
                                                if (charIdx > 0) {
                                                        textElement.textContent = phrases[phraseIdx].substring(0, charIdx - 1);
                                                                charIdx--;
                                                                        setTimeout(erase, 50);
                                                                            } else {
                                                                                    phraseIdx = (phraseIdx + 1) % phrases.length;
                                                                                            setTimeout(type, 500);
                                                                                                }
                                                                                                }

                                                                                                document.addEventListener("DOMContentLoaded", type);
                                                                                                