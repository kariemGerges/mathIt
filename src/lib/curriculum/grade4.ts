/**
 * Indiana Mathematics Curriculum — Grade 4 (complete, exhaustive).
 * Every learning objective is explicit. Aligned to Indiana Academic Standards 4.NS, 4.C, 4.AT, 4.G, 4.M, 4.DA.
 */

import type { GradeCurriculum } from "./curriculum-types";

export const grade4Curriculum: GradeCurriculum = {
  grade: "4",
  label: "Grade 4",
  domains: [
    {
      id: "operations-algebraic-thinking",
      name: "Operations & Algebraic Thinking",
      skillAreas: [
        {
          id: "multi-digit-add-sub-real-world",
          name: "Multi-Digit Addition and Subtraction (Real-World Problems)",
          standardCode: "4.AT.1",
          subskills: [
            {
              id: "real-world-add-sub",
              name: "Solve real-world problems with multi-digit add/subtract",
              objectives: [
                { id: "4-at1-1", text: "Solve real-world problems involving addition of multi-digit whole numbers (e.g., using drawings and equations with a symbol for the unknown).", standardCode: "4.AT.1" },
                { id: "4-at1-2", text: "Solve real-world problems involving subtraction of multi-digit whole numbers (e.g., using drawings and equations with a symbol for the unknown).", standardCode: "4.AT.1" },
                { id: "4-at1-3", text: "Represent a real-world addition or subtraction problem with an equation with a letter or symbol for the unknown.", standardCode: "4.AT.1" },
                { id: "4-at1-4", text: "Interpret the solution in the context of the problem.", standardCode: "4.AT.1" },
              ],
            },
          ],
        },
        {
          id: "relationships-between-operations",
          name: "Relationships Between Operations",
          standardCode: "4.AT.2",
          subskills: [
            {
              id: "add-mult-sub-div-inverse",
              name: "Relationships: add/multiply, subtract/divide, inverse mult/divide",
              objectives: [
                { id: "4-at2-1", text: "Recognize the relationship between addition and multiplication.", standardCode: "4.AT.2" },
                { id: "4-at2-2", text: "Recognize the relationship between subtraction and division.", standardCode: "4.AT.2" },
                { id: "4-at2-3", text: "Recognize the inverse relationship between multiplication and division.", standardCode: "4.AT.2" },
                { id: "4-at2-4", text: "Apply the relationship between addition and multiplication to solve real-world and mathematical problems.", standardCode: "4.AT.2" },
                { id: "4-at2-5", text: "Apply the relationship between subtraction and division to solve real-world and mathematical problems.", standardCode: "4.AT.2" },
                { id: "4-at2-6", text: "Apply the inverse relationship between multiplication and division to solve real-world and mathematical problems.", standardCode: "4.AT.2" },
              ],
            },
          ],
        },
        {
          id: "multiplicative-comparison",
          name: "Multiplicative Comparison",
          standardCode: "4.AT.3",
          subskills: [
            {
              id: "interpret-mult-equation",
              name: "Interpret multiplication as comparison; solve multiplicative comparison problems",
              objectives: [
                { id: "4-at3-1", text: "Interpret a multiplication equation as a comparison (e.g., 35 = 5 × 7 means 35 is 5 times as many as 7, and 7 times as many as 5).", standardCode: "4.AT.3" },
                { id: "4-at3-2", text: "Represent verbal statements of multiplicative comparison as multiplication equations.", standardCode: "4.AT.3" },
                { id: "4-at3-3", text: "Solve real-world problems involving multiplicative comparison (e.g., using drawings and equations with a symbol for the unknown).", standardCode: "4.AT.4" },
                { id: "4-at3-4", text: "Distinguish multiplicative comparison from additive comparison in word problems.", standardCode: "4.AT.4" },
                { id: "4-at3-5", text: "Solve multiplicative comparison problems with whole numbers (in Grade 4, division problems should not include a remainder per 4.AT.4).", standardCode: "4.AT.4" },
              ],
            },
          ],
        },
        {
          id: "fraction-word-problems",
          name: "Fraction Word Problems",
          standardCode: "4.AT.5",
          subskills: [
            {
              id: "add-sub-fractions-word",
              name: "Solve real-world problems with fraction add/subtract (common denominators)",
              objectives: [
                { id: "4-at5-1", text: "Solve real-world problems involving addition of fractions with the same whole and common denominators (e.g., using visual fraction models and equations).", standardCode: "4.AT.5" },
                { id: "4-at5-2", text: "Solve real-world problems involving subtraction of fractions with the same whole and common denominators (e.g., using visual fraction models and equations).", standardCode: "4.AT.5" },
                { id: "4-at5-3", text: "Represent a fraction addition or subtraction word problem with an equation.", standardCode: "4.AT.5" },
              ],
            },
          ],
        },
        {
          id: "patterns-relationships",
          name: "Patterns and Relationships",
          standardCode: "4.AT.6",
          subskills: [
            {
              id: "number-patterns",
              name: "Describe relationship between two variables; generate and extend number patterns",
              objectives: [
                { id: "4-at6-1", text: "Describe a relationship between two variables (e.g., \"the second number is 3 more than the first\").", standardCode: "4.AT.6" },
                { id: "4-at6-2", text: "Use a given relationship to find a second number when a first number is given.", standardCode: "4.AT.6" },
                { id: "4-at6-3", text: "Generate a number pattern that follows a given rule.", standardCode: "4.AT.6" },
                { id: "4-at6-4", text: "Identify the rule for a given number pattern.", standardCode: "4.AT.6" },
                { id: "4-at6-5", text: "Extend a number pattern that follows a given rule.", standardCode: "4.AT.6" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "number-operations-base-ten",
      name: "Number & Operations in Base Ten",
      skillAreas: [
        {
          id: "place-value-to-1M",
          name: "Place Value and Reading/Writing Whole Numbers to 1,000,000",
          standardCode: "4.NS.1",
          subskills: [
            {
              id: "read-write-represent",
              name: "Read, write, and represent whole numbers to 1,000,000",
              objectives: [
                { id: "4-ns1-1", text: "Read whole numbers up to 1,000,000.", standardCode: "4.NS.1" },
                { id: "4-ns1-2", text: "Write whole numbers up to 1,000,000.", standardCode: "4.NS.1" },
                { id: "4-ns1-3", text: "Represent whole numbers up to 1,000,000 using words.", standardCode: "4.NS.1" },
                { id: "4-ns1-4", text: "Represent whole numbers up to 1,000,000 using models (e.g., base-ten blocks, place-value charts).", standardCode: "4.NS.1" },
                { id: "4-ns1-5", text: "Represent whole numbers up to 1,000,000 in standard form.", standardCode: "4.NS.1" },
                { id: "4-ns1-6", text: "Represent whole numbers up to 1,000,000 in expanded form.", standardCode: "4.NS.1" },
                { id: "4-ns1-7", text: "Show equivalent forms of whole numbers up to 1,000,000 (e.g., 4,302 = 4,000 + 300 + 2).", standardCode: "4.NS.1" },
              ],
            },
          ],
        },
        {
          id: "compare-whole-numbers",
          name: "Comparing Whole Numbers",
          standardCode: "4.NS.2",
          subskills: [
            {
              id: "compare-symbols",
              name: "Compare two whole numbers up to 1,000,000",
              objectives: [
                { id: "4-ns2-1", text: "Compare two whole numbers up to 1,000,000 using the symbol >.", standardCode: "4.NS.2" },
                { id: "4-ns2-2", text: "Compare two whole numbers up to 1,000,000 using the symbol =.", standardCode: "4.NS.2" },
                { id: "4-ns2-3", text: "Compare two whole numbers up to 1,000,000 using the symbol <.", standardCode: "4.NS.2" },
                { id: "4-ns2-4", text: "Justify comparisons using place value understanding.", standardCode: "4.NS.2" },
              ],
            },
          ],
        },
        {
          id: "rounding",
          name: "Rounding",
          standardCode: "4.NS.9",
          subskills: [
            {
              id: "round-any-place",
              name: "Round multi-digit whole numbers to any place",
              objectives: [
                { id: "4-ns9-1", text: "Use place value understanding to round multi-digit whole numbers to the nearest ten.", standardCode: "4.NS.9" },
                { id: "4-ns9-2", text: "Use place value understanding to round multi-digit whole numbers to the nearest hundred.", standardCode: "4.NS.9" },
                { id: "4-ns9-3", text: "Use place value understanding to round multi-digit whole numbers to the nearest thousand.", standardCode: "4.NS.9" },
                { id: "4-ns9-4", text: "Use place value understanding to round multi-digit whole numbers to the nearest ten thousand.", standardCode: "4.NS.9" },
                { id: "4-ns9-5", text: "Use place value understanding to round multi-digit whole numbers to the nearest hundred thousand.", standardCode: "4.NS.9" },
                { id: "4-ns9-6", text: "Use place value understanding to round multi-digit whole numbers to any given place value.", standardCode: "4.NS.9" },
              ],
            },
          ],
        },
        {
          id: "multi-digit-add-subtract",
          name: "Multi-Digit Addition and Subtraction (Computation)",
          standardCode: "4.C.1",
          subskills: [
            {
              id: "fluent-add-subtract",
              name: "Add and subtract multi-digit whole numbers fluently",
              objectives: [
                { id: "4-c1-1", text: "Add multi-digit whole numbers fluently using a standard algorithm.", standardCode: "4.C.1" },
                { id: "4-c1-2", text: "Subtract multi-digit whole numbers fluently using a standard algorithm.", standardCode: "4.C.1" },
                { id: "4-c1-3", text: "Explain the steps of the algorithm or strategy used.", standardCode: "4.C.1" },
              ],
            },
          ],
        },
        {
          id: "multi-digit-multiplication",
          name: "Multi-Digit Multiplication",
          standardCode: "4.C.2",
          subskills: [
            {
              id: "multiply-4digit-1digit",
              name: "Multiply up to four digits by one digit; two two-digit numbers",
              objectives: [
                { id: "4-c2-1", text: "Multiply a whole number of up to four digits by a one-digit whole number using strategies based on place value.", standardCode: "4.C.2" },
                { id: "4-c2-2", text: "Multiply a whole number of up to four digits by a one-digit whole number using properties of operations.", standardCode: "4.C.2" },
                { id: "4-c2-3", text: "Multiply two two-digit numbers using strategies based on place value.", standardCode: "4.C.2" },
                { id: "4-c2-4", text: "Multiply two two-digit numbers using properties of operations.", standardCode: "4.C.2" },
                { id: "4-c2-5", text: "Describe the strategy used and explain the reasoning.", standardCode: "4.C.2" },
                { id: "4-c2-6", text: "Multiply fluently within 100 (know from memory all products of two one-digit numbers).", standardCode: "4.C.4" },
              ],
            },
          ],
        },
        {
          id: "properties-multiplication",
          name: "Properties of Multiplication",
          standardCode: "4.C.7",
          subskills: [
            {
              id: "commutative-associative-distributive",
              name: "Commutative, associative, and distributive properties",
              objectives: [
                { id: "4-c7-1", text: "Show that the order in which two numbers are multiplied (commutative property) does not change the product.", standardCode: "4.C.7" },
                { id: "4-c7-2", text: "Show that how numbers are grouped in multiplication (associative property) does not change the product.", standardCode: "4.C.7" },
                { id: "4-c7-3", text: "Use the commutative and associative properties to show that numbers can be multiplied in any order.", standardCode: "4.C.7" },
                { id: "4-c7-4", text: "Understand the distributive property (e.g., 8 × 7 = 8 × (5 + 2) = 8 × 5 + 8 × 2).", standardCode: "4.C.7" },
                { id: "4-c7-5", text: "Use the distributive property to multiply.", standardCode: "4.C.7" },
              ],
            },
          ],
        },
        {
          id: "long-division",
          name: "Long Division (Quotients and Remainders)",
          standardCode: "4.C.3",
          subskills: [
            {
              id: "quotients-remainders",
              name: "Find whole-number quotients and remainders",
              objectives: [
                { id: "4-c3-1", text: "Find whole-number quotients with up to four-digit dividends and one-digit divisors.", standardCode: "4.C.3" },
                { id: "4-c3-2", text: "Find remainders when dividing (up to four-digit dividends and one-digit divisors).", standardCode: "4.C.3" },
                { id: "4-c3-3", text: "Use strategies based on place value.", standardCode: "4.C.3" },
                { id: "4-c3-4", text: "Use the properties of operations.", standardCode: "4.C.3" },
                { id: "4-c3-5", text: "Use the relationship between multiplication and division.", standardCode: "4.C.3" },
                { id: "4-c3-6", text: "Describe the strategy used and explain the reasoning.", standardCode: "4.C.3" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "number-operations-fractions",
      name: "Number & Operations — Fractions",
      skillAreas: [
        {
          id: "fractions-whole-numbers",
          name: "Fractions and Whole Numbers",
          standardCode: "4.NS.3",
          subskills: [
            {
              id: "whole-as-fraction-mixed-improper",
              name: "Express whole numbers as fractions; mixed numbers and improper fractions",
              objectives: [
                { id: "4-ns3-1", text: "Express whole numbers as fractions (e.g., 3 = 3/1).", standardCode: "4.NS.3" },
                { id: "4-ns3-2", text: "Recognize fractions that are equivalent to whole numbers (e.g., 4/1 = 4).", standardCode: "4.NS.3" },
                { id: "4-ns3-3", text: "Name mixed numbers using objects or pictures.", standardCode: "4.NS.3" },
                { id: "4-ns3-4", text: "Write mixed numbers using objects or pictures.", standardCode: "4.NS.3" },
                { id: "4-ns3-5", text: "Name mixed numbers as improper fractions using objects or pictures.", standardCode: "4.NS.3" },
                { id: "4-ns3-6", text: "Write mixed numbers as improper fractions using objects or pictures.", standardCode: "4.NS.3" },
              ],
            },
          ],
        },
        {
          id: "equivalent-fractions",
          name: "Equivalent Fractions (Visual and Numeric)",
          standardCode: "4.NS.4",
          subskills: [
            {
              id: "explain-recognize-generate-equivalent",
              name: "Explain, recognize, and generate equivalent fractions",
              objectives: [
                { id: "4-ns4-1", text: "Explain why a fraction a/b is equivalent to (n × a)/(n × b) using visual fraction models.", standardCode: "4.NS.4" },
                { id: "4-ns4-2", text: "Attend to how the number and size of the parts differ even though the two fractions are the same size.", standardCode: "4.NS.4" },
                { id: "4-ns4-3", text: "Use this principle to recognize equivalent fractions.", standardCode: "4.NS.4" },
                { id: "4-ns4-4", text: "Use this principle to generate equivalent fractions.", standardCode: "4.NS.4" },
                { id: "4-ns4-5", text: "Limit denominators in Grade 4 to 2, 3, 4, 5, 6, 8, 10, 25, 100.", standardCode: "4.NS.4" },
              ],
            },
          ],
        },
        {
          id: "comparing-fractions",
          name: "Comparing Fractions",
          standardCode: "4.NS.5",
          subskills: [
            {
              id: "compare-fractions-benchmarks",
              name: "Compare two fractions; use benchmarks; same whole",
              objectives: [
                { id: "4-ns5-1", text: "Compare two fractions with different numerators and different denominators (e.g., by creating common denominators or numerators).", standardCode: "4.NS.5" },
                { id: "4-ns5-2", text: "Compare two fractions by comparing to a benchmark (0, 1/2, 1).", standardCode: "4.NS.5" },
                { id: "4-ns5-3", text: "Recognize that comparisons are valid only when the two fractions refer to the same whole.", standardCode: "4.NS.5" },
                { id: "4-ns5-4", text: "Record the results of comparisons with symbols >, =, or <.", standardCode: "4.NS.5" },
                { id: "4-ns5-5", text: "Justify the conclusions (e.g., using a visual fraction model).", standardCode: "4.NS.5" },
              ],
            },
          ],
        },
        {
          id: "decimals-tenths-hundredths",
          name: "Decimals (Tenths and Hundredths)",
          standardCode: "4.NS.6",
          subskills: [
            {
              id: "write-decimals",
              name: "Write tenths and hundredths in decimal and fraction notation",
              objectives: [
                { id: "4-ns6-1", text: "Write tenths in decimal notation.", standardCode: "4.NS.6" },
                { id: "4-ns6-2", text: "Write tenths in fraction notation.", standardCode: "4.NS.6" },
                { id: "4-ns6-3", text: "Write hundredths in decimal notation.", standardCode: "4.NS.6" },
                { id: "4-ns6-4", text: "Write hundredths in fraction notation.", standardCode: "4.NS.6" },
                { id: "4-ns6-5", text: "Use words to represent decimal numbers to hundredths.", standardCode: "4.NS.6" },
                { id: "4-ns6-6", text: "Use models to represent decimal numbers to hundredths.", standardCode: "4.NS.6" },
                { id: "4-ns6-7", text: "Use standard form to represent decimal numbers to hundredths.", standardCode: "4.NS.6" },
                { id: "4-ns6-8", text: "Use expanded form to represent decimal numbers to hundredths.", standardCode: "4.NS.6" },
                { id: "4-ns6-9", text: "Know the fraction and decimal equivalents for halves (e.g., 1/2 = 0.5 = 0.50).", standardCode: "4.NS.6" },
                { id: "4-ns6-10", text: "Know the fraction and decimal equivalents for fourths (e.g., 7/4 = 1 3/4 = 1.75).", standardCode: "4.NS.6" },
              ],
            },
            {
              id: "compare-decimals",
              name: "Compare two decimals to hundredths",
              objectives: [
                { id: "4-ns7-1", text: "Compare two decimals to hundredths by reasoning about their size based on the same whole.", standardCode: "4.NS.7" },
                { id: "4-ns7-2", text: "Record the results of decimal comparisons with symbols >, =, or <.", standardCode: "4.NS.7" },
                { id: "4-ns7-3", text: "Justify decimal comparison conclusions (e.g., using a visual model).", standardCode: "4.NS.7" },
              ],
            },
          ],
        },
        {
          id: "factors-multiples",
          name: "Factors and Multiples",
          standardCode: "4.NS.8",
          subskills: [
            {
              id: "factor-pairs-multiples",
              name: "Find factor pairs; recognize multiples",
              objectives: [
                { id: "4-ns8-1", text: "Find all factor pairs for a whole number in the range 1–100.", standardCode: "4.NS.8" },
                { id: "4-ns8-2", text: "Recognize that a whole number is a multiple of each of its factors.", standardCode: "4.NS.8" },
                { id: "4-ns8-3", text: "Determine whether a given whole number in the range 1–100 is a multiple of a given one-digit number.", standardCode: "4.NS.8" },
              ],
            },
          ],
        },
        {
          id: "fraction-add-subtract",
          name: "Fraction Addition and Subtraction (Like Denominators)",
          standardCode: "4.C.5",
          subskills: [
            {
              id: "add-subtract-fractions-mixed",
              name: "Add and subtract fractions and mixed numbers with common denominators",
              objectives: [
                { id: "4-c5-1", text: "Add fractions with common denominators.", standardCode: "4.C.5" },
                { id: "4-c5-2", text: "Subtract fractions with common denominators.", standardCode: "4.C.5" },
                { id: "4-c5-3", text: "Decompose a fraction into a sum of fractions with common denominators (e.g., 3/8 = 1/8 + 1/8 + 1/8).", standardCode: "4.C.5" },
                { id: "4-c5-4", text: "Understand addition of fractions as combining parts referring to the same whole.", standardCode: "4.C.5" },
                { id: "4-c5-5", text: "Understand subtraction of fractions as separating parts referring to the same whole.", standardCode: "4.C.5" },
                { id: "4-c5-6", text: "Add mixed numbers with common denominators (e.g., by replacing each mixed number with an equivalent fraction and/or using properties of operations and the relationship between addition and subtraction).", standardCode: "4.C.6" },
                { id: "4-c5-7", text: "Subtract mixed numbers with common denominators (e.g., by replacing each mixed number with an equivalent fraction and/or using properties of operations and the relationship between addition and subtraction).", standardCode: "4.C.6" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "measurement-data",
      name: "Measurement & Data",
      skillAreas: [
        {
          id: "length-measurement",
          name: "Length Measurement",
          standardCode: "4.M.1",
          subskills: [
            {
              id: "measure-length",
              name: "Measure length to quarter-inch, eighth-inch, millimeter",
              objectives: [
                { id: "4-m1-1", text: "Measure length to the nearest quarter-inch.", standardCode: "4.M.1" },
                { id: "4-m1-2", text: "Measure length to the nearest eighth-inch.", standardCode: "4.M.1" },
                { id: "4-m1-3", text: "Measure length to the nearest millimeter.", standardCode: "4.M.1" },
              ],
            },
          ],
        },
        {
          id: "measurement-units-conversions",
          name: "Measurement Units and Conversions",
          standardCode: "4.M.2",
          subskills: [
            {
              id: "relative-sizes-convert",
              name: "Relative sizes of units; express larger unit in terms of smaller",
              objectives: [
                { id: "4-m2-1", text: "Know relative sizes of measurement units within one system: km, m, cm.", standardCode: "4.M.2" },
                { id: "4-m2-2", text: "Know relative sizes of measurement units within one system: kg, g; lb, oz.", standardCode: "4.M.2" },
                { id: "4-m2-3", text: "Know relative sizes of measurement units within one system: L, mL.", standardCode: "4.M.2" },
                { id: "4-m2-4", text: "Know relative sizes of measurement units within one system: hr, min, sec.", standardCode: "4.M.2" },
                { id: "4-m2-5", text: "Express a measurement given in a larger unit in terms of a smaller unit (e.g., 3 ft = 36 in).", standardCode: "4.M.2" },
                { id: "4-m2-6", text: "Record measurement equivalents in a two-column table.", standardCode: "4.M.2" },
                { id: "4-m2-7", text: "Convert within a single system of measurement (length, mass, volume, time).", standardCode: "4.M.2" },
              ],
            },
          ],
        },
        {
          id: "real-world-measurement",
          name: "Real-World Problems (Measurement)",
          standardCode: "4.M.3",
          subskills: [
            {
              id: "four-ops-measurement",
              name: "Use four operations with distance, time, volume, mass, money",
              objectives: [
                { id: "4-m3-1", text: "Use the four operations to solve real-world problems involving distances.", standardCode: "4.M.3" },
                { id: "4-m3-2", text: "Use the four operations to solve real-world problems involving intervals of time.", standardCode: "4.M.3" },
                { id: "4-m3-3", text: "Use the four operations to solve real-world problems involving volumes.", standardCode: "4.M.3" },
                { id: "4-m3-4", text: "Use the four operations to solve real-world problems involving masses of objects.", standardCode: "4.M.3" },
                { id: "4-m3-5", text: "Use the four operations to solve real-world problems involving money.", standardCode: "4.M.3" },
                { id: "4-m3-6", text: "Solve addition and subtraction problems involving simple fractions in measurement contexts.", standardCode: "4.M.3" },
                { id: "4-m3-7", text: "Express measurements given in a larger unit in terms of a smaller unit when solving problems.", standardCode: "4.M.3" },
              ],
            },
          ],
        },
        {
          id: "area-perimeter",
          name: "Area and Perimeter",
          standardCode: "4.M.4",
          subskills: [
            {
              id: "area-perimeter-formulas",
              name: "Area and perimeter formulas; area as additive",
              objectives: [
                { id: "4-m4-1", text: "Apply the area formula for rectangles (A = l × w) to solve real-world problems.", standardCode: "4.M.4" },
                { id: "4-m4-2", text: "Apply the perimeter formula for rectangles to solve real-world problems.", standardCode: "4.M.4" },
                { id: "4-m4-3", text: "Apply the area and perimeter formulas to solve other mathematical problems.", standardCode: "4.M.4" },
                { id: "4-m4-4", text: "Recognize area as additive.", standardCode: "4.M.4" },
                { id: "4-m4-5", text: "Find the area of a complex shape composed of rectangles by decomposing it into non-overlapping rectangles.", standardCode: "4.M.4" },
                { id: "4-m4-6", text: "Add the areas of the non-overlapping parts to find the total area.", standardCode: "4.M.4" },
                { id: "4-m4-7", text: "Apply decomposition of complex shapes into rectangles to solve real-world problems.", standardCode: "4.M.4" },
              ],
            },
          ],
        },
        {
          id: "angle-measurement",
          name: "Angle Measurement",
          standardCode: "4.M.5",
          subskills: [
            {
              id: "angle-degree-measure",
              name: "Understand angle measure in degrees; measure and sketch angles",
              objectives: [
                { id: "4-m5-1", text: "Understand that an angle is measured with reference to a circle with its center at the common endpoint of the rays.", standardCode: "4.M.5" },
                { id: "4-m5-2", text: "Understand that the measure is the fraction of the circular arc between the points where the two rays intersect the circle.", standardCode: "4.M.5" },
                { id: "4-m5-3", text: "Understand that an angle that turns through 1/360 of a circle is called a one-degree angle.", standardCode: "4.M.5" },
                { id: "4-m5-4", text: "Understand that a one-degree angle can be used to measure other angles.", standardCode: "4.M.5" },
                { id: "4-m5-5", text: "Understand that an angle that turns through n one-degree angles has a measure of n degrees.", standardCode: "4.M.5" },
                { id: "4-m6-1", text: "Measure angles in whole-number degrees using appropriate tools (e.g., protractor).", standardCode: "4.M.6" },
                { id: "4-m6-2", text: "Sketch angles of specified measure.", standardCode: "4.M.6" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "geometry",
      name: "Geometry",
      skillAreas: [
        {
          id: "parallelograms-rhombuses-trapezoids",
          name: "Two-Dimensional Figures: Parallelograms, Rhombuses, Trapezoids",
          standardCode: "4.G.1",
          subskills: [
            {
              id: "identify-describe-draw",
              name: "Identify, describe, and draw parallelograms, rhombuses, trapezoids",
              objectives: [
                { id: "4-g1-1", text: "Identify parallelograms using appropriate tools (e.g., ruler, straightedge, technology).", standardCode: "4.G.1" },
                { id: "4-g1-2", text: "Describe parallelograms (e.g., opposite sides parallel).", standardCode: "4.G.1" },
                { id: "4-g1-3", text: "Draw parallelograms using appropriate tools.", standardCode: "4.G.1" },
                { id: "4-g1-4", text: "Identify rhombuses using appropriate tools.", standardCode: "4.G.1" },
                { id: "4-g1-5", text: "Describe rhombuses (e.g., four equal sides).", standardCode: "4.G.1" },
                { id: "4-g1-6", text: "Draw rhombuses using appropriate tools.", standardCode: "4.G.1" },
                { id: "4-g1-7", text: "Identify trapezoids using appropriate tools.", standardCode: "4.G.1" },
                { id: "4-g1-8", text: "Describe trapezoids (e.g., at least one pair of parallel sides).", standardCode: "4.G.1" },
                { id: "4-g1-9", text: "Draw trapezoids using appropriate tools.", standardCode: "4.G.1" },
              ],
            },
          ],
        },
        {
          id: "lines-of-symmetry",
          name: "Lines of Symmetry",
          standardCode: "4.G.2",
          subskills: [
            {
              id: "symmetry",
              name: "Recognize and draw lines of symmetry",
              objectives: [
                { id: "4-g2-1", text: "Recognize a line of symmetry in a two-dimensional figure.", standardCode: "4.G.2" },
                { id: "4-g2-2", text: "Draw lines of symmetry in two-dimensional figures.", standardCode: "4.G.2" },
                { id: "4-g2-3", text: "Identify figures that have lines of symmetry.", standardCode: "4.G.2" },
                { id: "4-g2-4", text: "Identify figures that do not have lines of symmetry.", standardCode: "4.G.2" },
              ],
            },
          ],
        },
        {
          id: "angles-rays-lines",
          name: "Angles, Rays, and Lines",
          standardCode: "4.G.3",
          subskills: [
            {
              id: "angles-right-acute-obtuse",
              name: "Angles as geometric shapes; right, acute, obtuse; perpendicular and parallel",
              objectives: [
                { id: "4-g3-1", text: "Recognize angles as geometric shapes formed wherever two rays share a common endpoint.", standardCode: "4.G.3" },
                { id: "4-g4-1", text: "Identify rays in two-dimensional figures.", standardCode: "4.G.4" },
                { id: "4-g4-2", text: "Identify angles (right, acute, obtuse) in two-dimensional figures.", standardCode: "4.G.4" },
                { id: "4-g4-3", text: "Describe right, acute, and obtuse angles.", standardCode: "4.G.4" },
                { id: "4-g4-4", text: "Identify perpendicular lines in two-dimensional figures.", standardCode: "4.G.4" },
                { id: "4-g4-5", text: "Identify parallel lines in two-dimensional figures.", standardCode: "4.G.4" },
                { id: "4-g4-6", text: "Draw rays using appropriate tools.", standardCode: "4.G.4" },
                { id: "4-g4-7", text: "Draw angles (right, acute, obtuse) using appropriate tools.", standardCode: "4.G.4" },
                { id: "4-g4-8", text: "Draw perpendicular and parallel lines using appropriate tools (e.g., ruler, straightedge, technology).", standardCode: "4.G.4" },
                { id: "4-g4-9", text: "Identify these elements in two-dimensional figures.", standardCode: "4.G.4" },
              ],
            },
          ],
        },
        {
          id: "classify-triangles-quadrilaterals",
          name: "Classifying Triangles and Quadrilaterals",
          standardCode: "4.G.5",
          subskills: [
            {
              id: "classify-by-properties",
              name: "Classify by parallel/perpendicular lines and angle type",
              objectives: [
                { id: "4-g5-1", text: "Classify triangles based on the presence or absence of parallel or perpendicular lines.", standardCode: "4.G.5" },
                { id: "4-g5-2", text: "Classify triangles based on the presence or absence of angles (right, acute, obtuse).", standardCode: "4.G.5" },
                { id: "4-g5-3", text: "Classify quadrilaterals based on the presence or absence of parallel or perpendicular lines.", standardCode: "4.G.5" },
                { id: "4-g5-4", text: "Classify quadrilaterals based on the presence or absence of angles (right, acute, obtuse).", standardCode: "4.G.5" },
                { id: "4-g5-5", text: "Use properties (sides, angles, parallel, perpendicular) to classify shapes.", standardCode: "4.G.5" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "data-analysis",
      name: "Data Analysis",
      skillAreas: [
        {
          id: "formulate-questions-collect",
          name: "Formulating Questions and Collecting Data",
          standardCode: "4.DA.1",
          subskills: [
            {
              id: "collect-represent-interpret",
              name: "Formulate questions; collect, represent, interpret data",
              objectives: [
                { id: "4-da1-1", text: "Formulate questions that can be addressed with data.", standardCode: "4.DA.1" },
                { id: "4-da1-2", text: "Use observations to collect data.", standardCode: "4.DA.1" },
                { id: "4-da1-3", text: "Use surveys to collect data.", standardCode: "4.DA.1" },
                { id: "4-da1-4", text: "Use experiments to collect data.", standardCode: "4.DA.1" },
                { id: "4-da1-5", text: "Represent data using tables (including frequency tables).", standardCode: "4.DA.1" },
                { id: "4-da1-6", text: "Represent data using line plots.", standardCode: "4.DA.1" },
                { id: "4-da1-7", text: "Represent data using bar graphs.", standardCode: "4.DA.1" },
                { id: "4-da1-8", text: "Interpret data presented in tables, line plots, and bar graphs.", standardCode: "4.DA.1" },
              ],
            },
          ],
        },
        {
          id: "line-plots-fractions",
          name: "Line Plots with Fractional Units",
          standardCode: "4.DA.2",
          subskills: [
            {
              id: "line-plot-fraction-add-subtract",
              name: "Make line plot with 1/2, 1/4, 1/8; solve fraction problems using data",
              objectives: [
                { id: "4-da2-1", text: "Make a line plot to display a data set of measurements in fractions of a unit (1/2, 1/4, 1/8).", standardCode: "4.DA.2" },
                { id: "4-da2-2", text: "Solve problems involving addition of fractions by using data displayed in line plots.", standardCode: "4.DA.2" },
                { id: "4-da2-3", text: "Solve problems involving subtraction of fractions by using data displayed in line plots.", standardCode: "4.DA.2" },
              ],
            },
          ],
        },
        {
          id: "circle-graphs",
          name: "Circle Graphs",
          standardCode: "4.DA.3",
          subskills: [
            {
              id: "interpret-circle-graph",
              name: "Interpret data in circle graphs",
              objectives: [
                { id: "4-da3-1", text: "Interpret data displayed in a circle graph (pie chart).", standardCode: "4.DA.3" },
                { id: "4-da3-2", text: "Answer questions about data in a circle graph.", standardCode: "4.DA.3" },
                { id: "4-da3-3", text: "Relate parts of a circle graph to the whole.", standardCode: "4.DA.3" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
